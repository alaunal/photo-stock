"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Download, Eye, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCollectionStore, MediaItem } from "@/lib/store";
import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedContent() {
  const [featuredItems, setFeaturedItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  const { addToCollection, removeFromCollection, isInCollection } =
    useCollectionStore();

  const handleToggleCollection = (item: MediaItem) => {
    if (isInCollection(item.id)) {
      removeFromCollection(item.id);
    } else {
      addToCollection(item);
    }
  };

  useEffect(() => {
    const fetchFeaturedContent = async () => {
      try {
        // Fetch featured content from Pixabay API
        const response = await fetch(
          `/api/pixabay?category=all&per_page=20&order=popular&safesearch=true`
        );
        if (response.ok) {
          const data = await response.json();
          setFeaturedItems(data.hits || []);
        }
      } catch (error) {
        console.error("Failed to fetch featured content:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedContent();
  }, []);

  if (loading) {
    return (
      <section className="py-16">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Content</h2>
            <p className="text-muted-foreground">
              Discover trending photos and illustrations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <CardContent className="p-4">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Featured Content</h2>
          <p className="text-muted-foreground text-balance">
            Discover trending photos and illustrations from our community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {featuredItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-white">
                <Image
                  src={item.webformatURL || "/placeholder.svg"}
                  alt={item.tags}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleCollection(item);
                    }}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isInCollection(item.id)
                          ? "fill-red-500 text-red-500"
                          : ""
                      }`}
                    />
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
                <p className="text-sm text-muted-foreground truncate">
                  {item.tags}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  by {item.user}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link href="/photos">
              Explore All Photos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
