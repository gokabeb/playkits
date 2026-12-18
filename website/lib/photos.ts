// Every photo and film on the site, in one place.
// These are free stock images (Unsplash and Pexels licences) standing in until we have
// our own. To swap one: put the file in /public and set `src` to "/your-photo.jpg".

/** `focus` is the part to keep in view when a photo is cropped, e.g. "30% 50%". */
export type PhotoInfo = { src: string; alt: string; by: string; focus?: string }

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`

export const photos = {
  yard: {
    src: unsplash("1614113036347-9f60df80730a"),
    alt: "Four children chasing bubbles in a garden",
    by: "Unsplash",
  },
  bigBubble: {
    src: unsplash("1468235786671-7d0c7b22c605"),
    alt: "A girl reaching up to make one enormous bubble",
    focus: "32% 50%",
    by: "Unsplash",
  },
  putty: {
    src: unsplash("1686704661323-6940d39921e8"),
    alt: "A child stretching yellow putty between their hands",
    by: "Nellie Adamyan",
  },
  coloring: {
    src: unsplash("1620398722262-969d8f2bc875"),
    alt: "A child coloring in a butterfly with a red crayon",
    by: "Lucas Alexander",
  },
  plush: {
    src: unsplash("1699995949647-1255ae2ab6fa"),
    alt: "A child in a field with a teddy bear strapped to their back",
    focus: "18% 50%",
    by: "Richard Stovall",
  },
  boardGame: {
    src: unsplash("1629760946220-5693ee4c46ac"),
    alt: "Pieces and dice on a brightly colored board game",
    by: "Nik Korba",
  },
  adultAndChild: {
    src: unsplash("1770096679916-2cd9c720d400"),
    alt: "An adult and a child drawing together at a table",
    by: "AMONWAT DUMKRUT",
  },
  catan: {
    src: "/karan-playing-catan.jpg",
    alt: "Karan with family around a game of Catan, raising glasses",
    by: "Karan Gupta",
  },
} satisfies Record<string, PhotoInfo>

const film = "https://videos.pexels.com/video-files/8065086/8065086"
const still = "https://images.pexels.com/videos/8065086/adolescence-adult-adventure-baby-8065086.jpeg"

export const heroFilm = {
  alt: "A boy blowing bubbles as the sun goes down",
  large: `${film}-hd_1920_1080_24fps.mp4`,
  small: `${film}-sd_960_540_24fps.mp4`,
  poster: `${still}?auto=compress&cs=tinysrgb&w=1600`,
  shareImage: `${still}?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200`,
}
