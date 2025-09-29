import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MediaGrid } from "@/components/media-grid"
import { PageHeader } from "@/components/page-header"

export default function PhotosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <PageHeader
          title="Free Stock Photos"
          description="Discover millions of high-quality photos for your creative projects"
          category="photo"
        />
        <MediaGrid type="photo" />
      </main>
      <Footer />
    </div>
  )
}
