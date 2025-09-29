"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Download, Eye, Play, MoreHorizontal } from "lucide-react"
import type { MediaItem } from "@/lib/store"
import { useCollectionStore } from "@/lib/store"
import { Skeleton } from "@/components/ui/skeleton"
import { MediaDetailModal } from "@/components/media-detail-modal"

interface VideoGridProps {
  searchQuery?: string
  category?: string
}

export function VideoGrid({ searchQuery = "", category = "all" }: VideoGridProps) {
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)

  const { addToCollection, removeFromCollection, isInCollection } = useCollectionStore()

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true)
      try {
        const response = await fetch(
          `/api/pixabay/videos?q=${encodeURIComponent(searchQuery)}&category=${category}&page=${page}&per_page=20`,
        )
        if (response.ok) {
          const data = await response.json()
          if (page === 1) {
            setItems(data.hits || [])
          } else {
            setItems((prev) => [...prev, ...(data.hits || [])])
          }
          setHasMore(data.hits?.length === 20)
        }
      } catch (error) {
        console.error("Failed to fetch videos:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [searchQuery, category, page])

  const handleToggleCollection = (item: MediaItem) => {
    if (isInCollection(item.id)) {
      removeFromCollection(item.id)
    } else {
      addToCollection({ ...item, type: "video" })
    }
  }

  const loadMore = () => {
    setPage((prev) => prev + 1)
  }

  if (loading && page === 1) {
    return (
      <section className="py-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 20 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-video w-full" />
                <CardContent className="p-4">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <video
                  src={item.videoURL}
                  poster={item.webformatURL}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  muted
                  loop
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/50 rounded-full p-3 opacity-80 group-hover:opacity-100 transition-opacity">
                    <Play className="h-6 w-6 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleToggleCollection(item)
                    }}
                  >
                    <Heart className={`h-4 w-4 ${isInCollection(item.id) ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedItem(item)
                    }}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    Video
                  </Badge>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {item.views.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      {item.downloads.toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground truncate">{item.tags}</p>
                <p className="text-xs text-muted-foreground mt-1">by {item.user}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {hasMore && (
          <div className="text-center mt-12">
            <Button onClick={loadMore} size="lg" disabled={loading}>
              {loading ? "Loading..." : "Load More"}
            </Button>
          </div>
        )}
      </div>

      {selectedItem && <MediaDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </section>
  )
}
