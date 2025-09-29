"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { SearchToolbar } from "@/components/search-toolbar"
import { MediaGrid } from "@/components/media-grid"
import { VideoGrid } from "@/components/video-grid"
import type { MediaItem } from "@/lib/store"

export function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const type = searchParams.get("type") || "all"
  const category = searchParams.get("category") || "all"
  const order = searchParams.get("order") || "popular"
  const orientation = searchParams.get("orientation") || "all"
  const minWidth = searchParams.get("min_width") || ""
  const minHeight = searchParams.get("min_height") || ""

  const [results, setResults] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [totalHits, setTotalHits] = useState(0)

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true)
      try {
        let apiUrl = ""
        if (type === "video") {
          apiUrl = `/api/pixabay/videos?q=${encodeURIComponent(query)}&category=${category}&order=${order}`
        } else {
          const imageType = type === "illustration" ? "vector" : type === "photo" ? "photo" : "all"
          apiUrl = `/api/pixabay?q=${encodeURIComponent(query)}&image_type=${imageType}&category=${category}&order=${order}&orientation=${orientation}`

          if (minWidth) apiUrl += `&min_width=${minWidth}`
          if (minHeight) apiUrl += `&min_height=${minHeight}`
        }

        const response = await fetch(apiUrl)
        if (response.ok) {
          const data = await response.json()
          setResults(data.hits || [])
          setTotalHits(data.totalHits || 0)
        }
      } catch (error) {
        console.error("Failed to fetch search results:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query, type, category, order, orientation, minWidth, minHeight])

  return (
    <div className="py-8">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">{query ? `Search results for "${query}"` : "Browse all media"}</h1>
          <p className="text-muted-foreground">
            {loading ? "Searching..." : `${totalHits.toLocaleString()} results found`}
          </p>
        </div>

        <SearchToolbar />

        <div className="mt-8">
          {type === "video" ? (
            <VideoGrid searchQuery={query} category={category} />
          ) : (
            <MediaGrid
              type={type === "illustration" ? "illustration" : "photo"}
              searchQuery={query}
              category={category}
            />
          )}
        </div>
      </div>
    </div>
  )
}
