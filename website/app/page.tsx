import { BoxScene } from "@/components/scene/box-scene"
import { ImpactLedger } from "@/components/home/impact-ledger"
import { StorySpread } from "@/components/home/story-spread"
import { Book } from "@/components/home/book"
import { PartnerInquiry } from "@/components/home/partner-inquiry"
import { GiveSection } from "@/components/home/give-section"

export default function HomePage() {
  return (
    <main>
      <BoxScene />
      <ImpactLedger />
      <StorySpread />
      <Book />
      <PartnerInquiry />
      <GiveSection />
    </main>
  )
}
