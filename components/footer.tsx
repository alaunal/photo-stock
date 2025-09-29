import Link from "next/link"
import { Camera } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <Camera className="h-5 w-5 text-primary" />
              Photo Stock
            </Link>
            <p className="text-sm text-muted-foreground">
              Discover and download high-quality free photos, illustrations, and videos.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Browse</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/photos" className="text-muted-foreground hover:text-foreground">
                  Photos
                </Link>
              </li>
              <li>
                <Link href="/illustrations" className="text-muted-foreground hover:text-foreground">
                  Illustrations
                </Link>
              </li>
              <li>
                <Link href="/vectors" className="text-muted-foreground hover:text-foreground">
                  Vectors
                </Link>
              </li>
              <li>
                <Link href="/videos" className="text-muted-foreground hover:text-foreground">
                  Videos
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Features</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/collection" className="text-muted-foreground hover:text-foreground">
                  My Collection
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-foreground">
                  Advanced Search
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">About</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="https://pixabay.com"
                  target="_blank"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Powered by Pixabay
                </Link>
              </li>
              <li>
                <Link href="https://github.com/alaunal/photo-stock" target="_blank" className="text-muted-foreground hover:text-foreground">
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 PixaGallery. Built with Next.js and powered by Pixabay API.</p>
        </div>
      </div>
    </footer>
  )
}
