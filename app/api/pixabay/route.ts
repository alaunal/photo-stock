import { type NextRequest, NextResponse } from "next/server"

const PIXABAY_API_KEY = process.env.PIXABAY_API_KEY || ""
const PIXABAY_BASE_URL = "https://pixabay.com/api/"

// Rate limiting - simple in-memory store (in production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()
const RATE_LIMIT = 100 // requests per hour
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour in milliseconds

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const userLimit = rateLimitMap.get(ip)

  if (!userLimit || now > userLimit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return true
  }

  if (userLimit.count >= RATE_LIMIT) {
    return false
  }

  userLimit.count++
  return true
}

export async function GET(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.ip || request.headers.get("x-forwarded-for") || "unknown"

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429, headers: { "Retry-After": "3600" } },
      )
    }

    const { searchParams } = new URL(request.url)

    // Validate and sanitize parameters
    const query = searchParams.get("q")?.trim() || ""
    const category = searchParams.get("category") || "all"
    const imageType = searchParams.get("image_type") || "all"
    const page = Math.max(1, Number.parseInt(searchParams.get("page") || "1"))
    const perPage = Math.min(200, Math.max(3, Number.parseInt(searchParams.get("per_page") || "20")))
    const order = searchParams.get("order") || "popular"
    const safesearch = searchParams.get("safesearch") || "true"
    const orientation = searchParams.get("orientation") || "all"
    const minWidth = searchParams.get("min_width") || ""
    const minHeight = searchParams.get("min_height") || ""

    // Validate enum values
    const validCategories = [
      "all",
      "backgrounds",
      "fashion",
      "nature",
      "science",
      "education",
      "feelings",
      "health",
      "people",
      "religion",
      "places",
      "animals",
      "industry",
      "computer",
      "food",
      "sports",
      "transportation",
      "travel",
      "buildings",
      "business",
      "music",
    ]
    const validImageTypes = ["all", "photo", "illustration", "vector"]
    const validOrders = ["popular", "latest", "ec"]
    const validOrientations = ["all", "horizontal", "vertical"]

    if (!validCategories.includes(category)) {
      return NextResponse.json({ error: "Invalid category parameter" }, { status: 400 })
    }

    if (!validImageTypes.includes(imageType)) {
      return NextResponse.json({ error: "Invalid image_type parameter" }, { status: 400 })
    }

    if (!validOrders.includes(order)) {
      return NextResponse.json({ error: "Invalid order parameter" }, { status: 400 })
    }

    if (!validOrientations.includes(orientation)) {
      return NextResponse.json({ error: "Invalid orientation parameter" }, { status: 400 })
    }

    // Build Pixabay API URL
    const pixabayUrl = new URL(PIXABAY_BASE_URL)
    pixabayUrl.searchParams.set("key", PIXABAY_API_KEY)
    pixabayUrl.searchParams.set("q", query)
    pixabayUrl.searchParams.set("category", category)
    pixabayUrl.searchParams.set("image_type", imageType)
    pixabayUrl.searchParams.set("page", page.toString())
    pixabayUrl.searchParams.set("per_page", perPage.toString())
    pixabayUrl.searchParams.set("order", order)
    pixabayUrl.searchParams.set("safesearch", safesearch)

    if (orientation !== "all") {
      pixabayUrl.searchParams.set("orientation", orientation)
    }

    if (minWidth && !isNaN(Number.parseInt(minWidth))) {
      pixabayUrl.searchParams.set("min_width", minWidth)
    } else {
      pixabayUrl.searchParams.set("min_width", "640")
    }

    if (minHeight && !isNaN(Number.parseInt(minHeight))) {
      pixabayUrl.searchParams.set("min_height", minHeight)
    } else {
      pixabayUrl.searchParams.set("min_height", "480")
    }

    // Make request to Pixabay API
    const response = await fetch(pixabayUrl.toString(), {
      headers: {
        "User-Agent": "PixaGallery/1.0",
      },
    })

    if (!response.ok) {
      if (response.status === 429) {
        return NextResponse.json({ error: "API rate limit exceeded. Please try again later." }, { status: 429 })
      }
      throw new Error(`Pixabay API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()

    // Transform the data to match our MediaItem interface
    const transformedHits =
      data.hits?.map((hit: any) => ({
        id: hit.id,
        webformatURL: hit.webformatURL,
        largeImageURL: hit.largeImageURL,
        fullHDURL: hit.fullHDURL,
        videoURL: hit.videos?.medium?.url,
        tags: hit.tags,
        user: hit.user,
        views: hit.views,
        downloads: hit.downloads,
        likes: hit.likes,
        type: hit.type || imageType === "vector" ? "illustration" : "photo",
        category: hit.category || "general",
      })) || []

    // Add cache headers
    const headers = new Headers()
    headers.set("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600") // Cache for 5 minutes
    headers.set("X-RateLimit-Limit", RATE_LIMIT.toString())
    headers.set("X-RateLimit-Remaining", (RATE_LIMIT - (rateLimitMap.get(ip)?.count || 0)).toString())

    return NextResponse.json(
      {
        ...data,
        hits: transformedHits,
      },
      { headers },
    )
  } catch (error) {
    console.error("Pixabay API error:", error)

    // Return appropriate error response
    if (error instanceof Error && error.message.includes("fetch")) {
      return NextResponse.json({ error: "Unable to connect to Pixabay API" }, { status: 503 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
