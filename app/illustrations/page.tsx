import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MediaGrid } from "@/components/media-grid"
import { PageHeader } from "@/components/page-header"

export default function IllustrationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <PageHeader
          title="Free Illustrations"
          description="Beautiful vector illustrations and digital artwork for any project"
          category="illustration"
        />
        <MediaGrid type="illustration" />
      </main>
      <Footer />
    </div>
  )
}
