import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { VideoGrid } from "@/components/video-grid"
import { PageHeader } from "@/components/page-header"

export default function VideosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <PageHeader
          title="Free Stock Videos"
          description="High-quality video clips and motion graphics for your projects"
          category="video"
        />
        <VideoGrid />
      </main>
      <Footer />
    </div>
  )
}
