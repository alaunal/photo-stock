"use client"

import type React from "react"

import { useState } from "react"
import { Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

interface PageHeaderProps {
  title: string
  description: string
  category: string
}

const categories = {
  photo: ["Nature", "People", "Animals", "Food", "Travel", "Architecture", "Business", "Technology"],
  illustration: ["Vector", "Digital Art", "Icons", "Patterns", "Abstract", "Characters", "Logos", "Graphics"],
  vector: ["Vector", "Digital Art", "Icons", "Patterns", "Abstract", "Characters", "Logos", "Graphics"],
  video: ["Nature", "Business", "Technology", "Abstract", "People", "Motion Graphics", "Timelapse", "Animation"],
}

export function PageHeader({ title, description, category }: PageHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}&type=${category}`)
    }
  }

  const handleCategoryClick = (cat: string) => {
    router.push(`/search?q=${encodeURIComponent(cat)}&type=${category}`)
  }

  const categoryList = categories[category as keyof typeof categories] || []

  return (
    <section className="py-12 lg:py-16 border-b">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-balance">{title}</h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">{description}</p>
          </div>

          {/* Search form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={`Search ${category}s...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 h-12 bg-background/50 backdrop-blur border-2 focus:border-primary"
              />
              <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                Search
              </Button>
            </div>
          </form>

          {/* Category filters */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Popular categories:</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {categoryList.map((cat) => (
                <Button
                  key={cat}
                  variant="outline"
                  size="sm"
                  onClick={() => handleCategoryClick(cat)}
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
