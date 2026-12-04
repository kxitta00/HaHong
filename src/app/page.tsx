import { MobilePage } from "@/components/layout/MobilePage"
import { HowToBox } from "@/components/search/HowToBox"
import { SearchForm } from "@/components/search/SearchForm"
import { SearchHeader } from "@/components/search/SearchHeader"



export default function Home() {
  return (
    <main className="min-h-dvh bg-locked-bg">
      <MobilePage top={<><SearchHeader /><SearchForm /></>}>
        <HowToBox />
      </MobilePage>
    </main>
  )
}
