import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CollectionGrid } from "@/components/collection-grid"

export default function CollectionPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="py-12 lg:py-16 border-b">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center space-y-4">
              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight text-balance">My Collection</h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                Your favorite photos, illustrations, and videos saved for easy access
              </p>
            </div>
          </div>
        </div>
        <CollectionGrid />
      </main>
      <Footer />
    </div>
  )
}
