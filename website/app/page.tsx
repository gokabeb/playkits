import { Hero } from "@/components/home/hero"
import { Inside } from "@/components/home/inside"
import { Story } from "@/components/home/story"
import { KitList } from "@/components/home/kit-list"
import { Impact } from "@/components/home/impact"
import { Give } from "@/components/home/give"
import { Book } from "@/components/home/book"
import { PartnerBand } from "@/components/home/partner-band"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Inside />
      <Impact />
      <Story />
      <KitList />
      <Give />
      <Book />
      <PartnerBand />
    </main>
  )
}
