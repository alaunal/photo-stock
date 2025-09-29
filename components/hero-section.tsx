"use client"

import type React from "react"

import { useState } from "react"
import { Search, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

const categories = [
  "Nature",
  "Technology",
  "Business",
  "People",
  "Animals",
  "Food",
  "Travel",
  "Architecture",
  "Art",
  "Sports",
  "Fashion",
  "Music",
  "Health",
  "Education",
  "Abstract",
]

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleCategoryClick = (category: string) => {
    router.push(`/search?q=${encodeURIComponent(category)}`)
  }

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/50" />

      <div className="container mx-auto relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Hero title */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
              <Badge variant="secondary" className="text-sm">
                Powered by Pixabay API
              </Badge>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance">
              Discover Stunning <span className="text-primary">Free Media</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explore millions of high-quality photos, illustrations, and videos. All free to download and use for your
              creative projects.
            </p>
          </div>

          {/* Search form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for photos, illustrations, vectors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 h-14 text-lg bg-background/50 backdrop-blur border-2 focus:border-primary"
              />
              <Button type="submit" size="lg" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                Search
              </Button>
            </div>
          </form>

          {/* Category chips */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Popular categories:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  onClick={() => handleCategoryClick(category)}
                  className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.5M+</div>
              <div className="text-sm text-muted-foreground">High-quality images</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Free to use</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Always available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
