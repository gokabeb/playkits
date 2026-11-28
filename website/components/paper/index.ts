import type { ToolId } from "@/lib/kits"
import type { ArtProps } from "./art"
import { Pinwheel, Bubbles, Putty, Mandala, Plush, WorryDoll, Lifebook } from "./anchor-tools"
import {
  BoardGame,
  Rhythm,
  Parachute,
  StoryCards,
  EmotionPoster,
  GuideBook,
  Manual,
  ActivityCards,
  PhoneCall,
  SensoryBag,
  EmotionCards,
  BreathStraw,
  SimpleGame,
} from "./other-tools"

export { BoxBody, BoxBack, BoxFlap, BOX_VIEWBOX, type FlapSide } from "./box"
export type { ArtProps } from "./art"

export const toolArt: Record<ToolId, (p: ArtProps) => React.JSX.Element> = {
  pinwheel: Pinwheel,
  bubbles: Bubbles,
  putty: Putty,
  mandala: Mandala,
  plush: Plush,
  "worry-doll": WorryDoll,
  lifebook: Lifebook,
  "board-game": BoardGame,
  rhythm: Rhythm,
  parachute: Parachute,
  "story-cards": StoryCards,
  "emotion-poster": EmotionPoster,
  "guide-book": GuideBook,
  manual: Manual,
  "activity-cards": ActivityCards,
  "phone-call": PhoneCall,
  "sensory-bag": SensoryBag,
  "emotion-cards": EmotionCards,
  "breath-straw": BreathStraw,
  "simple-game": SimpleGame,
}
