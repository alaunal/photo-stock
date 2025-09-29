interface ApiResponse<T> {
  data?: T
  error?: string
  status: number
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl = "") {
    this.baseUrl = baseUrl
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
    try {
      const url = new URL(`${this.baseUrl}${endpoint}`, window.location.origin)

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value) url.searchParams.set(key, value)
        })
      }

      const response = await fetch(url.toString())
      const data = await response.json()

      if (!response.ok) {
        return {
          error: data.error || `HTTP ${response.status}`,
          status: response.status,
        }
      }

      return {
        data,
        status: response.status,
      }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Network error",
        status: 0,
      }
    }
  }
}

export const apiClient = new ApiClient("/api")

// Pixabay API helpers
export const pixabayApi = {
  searchImages: (params: {
    q?: string
    category?: string
    image_type?: string
    page?: number
    per_page?: number
    order?: string
    orientation?: string
    min_width?: string
    min_height?: string
  }) => apiClient.get("/pixabay", params as Record<string, string>),

  searchVideos: (params: {
    q?: string
    category?: string
    page?: number
    per_page?: number
    order?: string
  }) => apiClient.get("/pixabay/videos", params as Record<string, string>),
}
