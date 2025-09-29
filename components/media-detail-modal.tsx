"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Heart, Download, Eye, User, Tag, ExternalLink, X } from "lucide-react"
import Image from "next/image"
import type { MediaItem } from "@/lib/store"
import { useCollectionStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

interface MediaDetailModalProps {
  item: MediaItem
  onClose: () => void
}

export function MediaDetailModal({ item, onClose }: MediaDetailModalProps) {
  const [downloading, setDownloading] = useState(false)
  const { addToCollection, removeFromCollection, isInCollection } = useCollectionStore()
  const { toast } = useToast()

  const handleToggleCollection = () => {
    if (isInCollection(item.id)) {
      removeFromCollection(item.id)
      toast({
        title: "Removed from collection",
        description: "Item has been removed from your collection.",
      })
    } else {
      addToCollection(item)
      toast({
        title: "Added to collection",
        description: "Item has been added to your collection.",
      })
    }
  }

  const handleDownload = async (url: string, filename: string) => {
    setDownloading(true)
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = downloadUrl
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)

      toast({
        title: "Download started",
        description: "Your file is being downloaded.",
      })
    } catch (error) {
      toast({
        title: "Download failed",
        description: "There was an error downloading the file.",
        variant: "destructive",
      })
    } finally {
      setDownloading(false)
    }
  }

  const downloadOptions = [
    {
      label: "Small",
      url: item.webformatURL,
      size: "640×480",
    },
    {
      label: "Medium",
      url: item.largeImageURL,
      size: "1920×1280",
    },
  ]

  if (item.fullHDURL) {
    downloadOptions.push({
      label: "Large",
      url: item.fullHDURL,
      size: "1920×1080",
    })
  }

  if (item.videoURL) {
    downloadOptions.push({
      label: "Video",
      url: item.videoURL,
      size: "HD",
    })
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <div className="flex flex-col lg:flex-row h-full">
          {/* Image/Video Section */}
          <div className="flex-1 relative bg-muted">
            {item.type === "video" && item.videoURL ? (
              <video
                src={item.videoURL}
                poster={item.webformatURL}
                controls
                className="w-full h-full object-contain"
                style={{ maxHeight: "70vh" }}
              />
            ) : (
              <div className="relative w-full h-full min-h-[400px] lg:min-h-[600px]">
                <Image
                  src={item.largeImageURL || item.webformatURL || "/placeholder.svg"}
                  alt={item.tags}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-96 flex flex-col">
            <DialogHeader className="p-6 pb-4">
              <DialogTitle className="text-xl font-bold">Media Details</DialogTitle>
            </DialogHeader>

            <ScrollArea className="flex-1 px-6">
              <div className="space-y-6 pb-6">
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    onClick={handleToggleCollection}
                    variant={isInCollection(item.id) ? "default" : "outline"}
                    className="flex-1"
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isInCollection(item.id) ? "fill-current" : ""}`} />
                    {isInCollection(item.id) ? "Loved" : "Love"}
                  </Button>
                </div>

                {/* Download Options */}
                <div className="space-y-3">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Options
                  </h3>
                  <div className="space-y-2">
                    {downloadOptions.map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-between bg-transparent"
                        onClick={() =>
                          handleDownload(
                            option.url,
                            `pixabay-${item.id}-${option.label.toLowerCase()}.${item.type === "video" ? "mp4" : "jpg"}`,
                          )
                        }
                        disabled={downloading}
                      >
                        <span>{option.label}</span>
                        <span className="text-xs text-muted-foreground">{option.size}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Media Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{item.type}</Badge>
                    <Badge variant="outline">{item.category}</Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">by {item.user}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span>{item.views.toLocaleString()} views</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Download className="h-4 w-4 text-muted-foreground" />
                        <span>{item.downloads.toLocaleString()} downloads</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-muted-foreground" />
                        <span>{item.likes.toLocaleString()} likes</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Tags */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.split(", ").map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* External Link */}
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a
                      href={`https://pixabay.com/photos/${item.id}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View on Pixabay
                    </a>
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
