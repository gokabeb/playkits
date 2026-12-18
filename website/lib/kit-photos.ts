import type { KitSlug } from "./kits"
import { photos, type PhotoInfo } from "./photos"

export const kitPhotos: Record<KitSlug, PhotoInfo> = {
  anchor: photos.putty,
  circle: photos.boardGame,
  facilitator: photos.adultAndChild,
  resilience: photos.plush,
}
