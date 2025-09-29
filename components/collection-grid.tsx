"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, Eye, Trash2, Search, Filter, HeartOff } from "lucide-react"
import Image from "next/image"
import type { MediaItem } from "@/lib/store"
import { useCollectionStore } from "@/lib/store"
import { MediaDetailModal } from "@/components/media-detail-modal"
import { useToast } from "@/hooks/use-toast"

export function CollectionGrid() {
  const { collection, removeFromCollection } = useCollectionStore()
  const [filteredCollection, setFilteredCollection] = useState<MediaItem[]>([])
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const { toast } = useToast()

  useEffect(() => {
    let filtered = [...collection]

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.tags.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.user.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply type filter
    if (filterType !== "all") {
      filtered = filtered.filter((item) => item.type === filterType)
    }

    // Apply sorting
    switch (sortBy) {
      case "newest":
        // Since we don't have a date, we'll use the order they were added (reverse order)
        filtered = filtered.reverse()
        break
      case "oldest":
        // Keep original order
        break
      case "most_liked":
        filtered = filtered.sort((a, b) => b.likes - a.likes)
        break
      case "most_viewed":
        filtered = filtered.sort((a, b) => b.views - a.views)
        break
      case "most_downloaded":
        filtered = filtered.sort((a, b) => b.downloads - a.downloads)
        break
    }

    setFilteredCollection(filtered)
  }, [collection, searchQuery, filterType, sortBy])

  const handleRemoveFromCollection = (item: MediaItem) => {
    removeFromCollection(item.id)
    toast({
      title: "Removed from collection",
      description: `"${item.tags.split(", ")[0]}" has been removed from your collection.`,
    })
  }

  const clearAllCollection = () => {
    if (window.confirm("Are you sure you want to clear your entire collection? This action cannot be undone.")) {
      collection.forEach((item) => removeFromCollection(item.id))
      toast({
        title: "Collection cleared",
        description: "All items have been removed from your collection.",
      })
    }
  }

  if (collection.length === 0) {
    return (
      <section className="py-16">
        <div className="container mx-auto">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <HeartOff className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Your collection is empty</h3>
              <p className="text-muted-foreground">
                Start building your collection by clicking the heart icon on photos, illustrations, and videos you love.
              </p>
            </div>
            <Button asChild>
              <a href="/">Explore Media</a>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8">
      <div className="container mx-auto">
        {/* Collection Stats and Controls */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold">
                {filteredCollection.length} of {collection.length} items
              </h2>
              <p className="text-sm text-muted-foreground">
                {collection.filter((item) => item.type === "photo").length} photos,{" "}
                {collection.filter((item) => item.type === "illustration").length} illustrations,{" "}
                {collection.filter((item) => item.type === "vector").length} vectors,{" "}
                {collection.filter((item) => item.type === "video").length} videos
              </p>
            </div>
            <Button variant="outline" onClick={clearAllCollection} className="bg-transparent">
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          </div>

          {/* Search and Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search your collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="photo">Photos</SelectItem>
                  <SelectItem value="illustration">Illustrations</SelectItem>
                  <SelectItem value="vector">Vectors</SelectItem>
                  <SelectItem value="video">Videos</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="most_liked">Most Liked</SelectItem>
                  <SelectItem value="most_viewed">Most Viewed</SelectItem>
                  <SelectItem value="most_downloaded">Most Downloaded</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Collection Grid */}
        {filteredCollection.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
              <Filter className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No items match your filters</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCollection.map((item) => (
              <Card key={item.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  {item.type === "video" && item.videoURL ? (
                    <video
                      src={item.videoURL}
                      poster={item.webformatURL}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                      muted
                      loop
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => e.currentTarget.pause()}
                      onClick={() => setSelectedItem(item)}
                    />
                  ) : (
                    <Image
                      src={item.webformatURL || "/placeholder.svg"}
                      alt={item.tags}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      onClick={() => setSelectedItem(item)}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemoveFromCollection(item)
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {item.type}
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
        )}
      </div>

      {selectedItem && <MediaDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </section>
  )
}
