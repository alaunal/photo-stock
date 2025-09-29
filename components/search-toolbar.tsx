"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Filter, ChevronDown, X } from "lucide-react"

const categories = [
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

const sortOptions = [
  { value: "popular", label: "Popular" },
  { value: "latest", label: "Latest" },
  { value: "ec", label: "Editor's Choice" },
]

const orientations = [
  { value: "all", label: "All Orientations" },
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
]

const mediaTypes = [
  { value: "all", label: "All Types" },
  { value: "photo", label: "Photos" },
  { value: "illustration", label: "Illustrations" },
  { value: "vector", label: "Vectors" },
  { value: "video", label: "Videos" },
]

export function SearchToolbar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({
    type: searchParams.get("type") || "all",
    category: searchParams.get("category") || "all",
    order: searchParams.get("order") || "popular",
    orientation: searchParams.get("orientation") || "all",
    minWidth: searchParams.get("min_width") || "",
    minHeight: searchParams.get("min_height") || "",
  })

  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "")
    setFilters({
      type: searchParams.get("type") || "all",
      category: searchParams.get("category") || "all",
      order: searchParams.get("order") || "popular",
      orientation: searchParams.get("orientation") || "all",
      minWidth: searchParams.get("min_width") || "",
      minHeight: searchParams.get("min_height") || "",
    })
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    updateUrl({ q: searchQuery })
  }

  const updateUrl = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(newParams).forEach(([key, value]) => {
      if (value && value !== "all" && value !== "") {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })

    router.push(`/search?${params.toString()}`)
  }

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    updateUrl({ ...newFilters, q: searchQuery })
  }

  const clearFilters = () => {
    const clearedFilters = {
      type: "all",
      category: "all",
      order: "popular",
      orientation: "all",
      minWidth: "",
      minHeight: "",
    }
    setFilters(clearedFilters)
    updateUrl({ ...clearedFilters, q: searchQuery })
  }

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === "order") return value !== "popular"
    return value !== "all" && value !== ""
  })

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for photos, illustrations, vectors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Search</Button>
            <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Filter className="h-4 w-4" />
                  Filters
                  {hasActiveFilters && <span className="bg-primary text-primary-foreground rounded-full w-2 h-2" />}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
          </form>
        </CardContent>
      </Card>

      {/* Advanced Filters */}
      <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
        <CollapsibleContent>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Advanced Filters</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="flex items-center gap-2">
                    <X className="h-4 w-4" />
                    Clear Filters
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {/* Media Type */}
                <div className="space-y-2">
                  <Label>Media Type</Label>
                  <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mediaTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Sort Order */}
                <div className="space-y-2">
                  <Label>Sort By</Label>
                  <Select value={filters.order} onValueChange={(value) => handleFilterChange("order", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Orientation */}
                {filters.type !== "video" && (
                  <div className="space-y-2">
                    <Label>Orientation</Label>
                    <Select
                      value={filters.orientation}
                      onValueChange={(value) => handleFilterChange("orientation", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {orientations.map((orientation) => (
                          <SelectItem key={orientation.value} value={orientation.value}>
                            {orientation.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Minimum Width */}
                {filters.type !== "video" && (
                  <div className="space-y-2">
                    <Label>Min Width (px)</Label>
                    <Input
                      type="number"
                      placeholder="e.g. 1920"
                      value={filters.minWidth}
                      onChange={(e) => handleFilterChange("minWidth", e.target.value)}
                    />
                  </div>
                )}

                {/* Minimum Height */}
                {filters.type !== "video" && (
                  <div className="space-y-2">
                    <Label>Min Height (px)</Label>
                    <Input
                      type="number"
                      placeholder="e.g. 1080"
                      value={filters.minHeight}
                      onChange={(e) => handleFilterChange("minHeight", e.target.value)}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
