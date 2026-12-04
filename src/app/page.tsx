import { HowToBox } from "@/components/search/HowToBox"
import { SearchForm } from "@/components/search/SearchForm"
import { SearchHeader } from "@/components/search/SearchHeader"



export default function Home() {
  return (
    <main className="min-h-dvh bg-locked-bg">
      <div className="mx-auto flex max-w-120 flex-col gap-8">
        <SearchHeader />
        <SearchForm />
        <HowToBox />
      </div>
    </main>
  )
}
