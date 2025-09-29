"use client"

import { useCollectionStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, ImageIcon, Video, Palette } from "lucide-react"

export function CollectionStats() {
  const { collection } = useCollectionStore()

  const stats = {
    total: collection.length,
    photos: collection.filter((item) => item.type === "photo").length,
    illustrations: collection.filter((item) => item.type === "illustration" || item.type === "vector").length,
    videos: collection.filter((item) => item.type === "video").length,
  }

  const statCards = [
    {
      title: "Total Items",
      value: stats.total,
      icon: Heart,
      description: "Items in collection",
    },
    {
      title: "Photos",
      value: stats.photos,
      icon: ImageIcon,
      description: "Stock photos",
    },
    {
      title: "Illustrations",
      value: stats.illustrations,
      icon: Palette,
      description: "Vectors & illustrations",
    },
    {
      title: "Videos",
      value: stats.videos,
      icon: Video,
      description: "Video clips",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
