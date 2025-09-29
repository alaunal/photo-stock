"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Heart, Github, Camera } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Explore", href: "/" },
  { name: "Photos", href: "/photos" },
  { name: "Illustrations", href: "/illustrations" },
  { name: "Vectors", href: "/vectors" },
  { name: "Videos", href: "/videos" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Camera className="h-6 w-6 text-primary" />
            Photo Stock
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/collection">
              <Heart className="h-4 w-4 mr-2" />
              My Collection
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="https://github.com/alaunal" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-2" />
              Follow
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
