import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MediaGrid } from "@/components/media-grid"
import { PageHeader } from "@/components/page-header"

export default function VectorPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <PageHeader
          title="Free Stock Vectors"
          description="Discover millions of high-quality vectors for your creative projects"
          category="vector"
        />
        <MediaGrid type="vector" />
      </main>
      <Footer />
    </div>
  )
}
