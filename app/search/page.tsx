import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SearchResults } from "@/components/search-results"
import { Suspense } from "react"

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Suspense fallback={<div>Loading...</div>}>
          <SearchResults />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
