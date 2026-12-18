"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { heroFilm } from "@/lib/photos"

export function Hero() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  // Started from here rather than with autoplay, so people who ask their
  // device for less motion get the still image until they press play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    video.current?.play()?.catch(() => {})
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) v.play()?.catch(() => {})
    else v.pause()
  }

  return (
    <section aria-labelledby="hero-title" className="pt-18">
      <div className="wrap py-10 text-center sm:py-14">
        <h1
          id="hero-title"
          className="mx-auto max-w-[17ch] text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
        >
          Play kits for children healing from trauma.
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-soft sm:text-xl">
          $15 pays for one child&apos;s kit. We&apos;re all volunteers, so every dollar goes to kits.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link href="/give" className="btn btn-sun">
            Give a kit
          </Link>
          <Link href="/kits" className="text-link">
            See what&apos;s inside
          </Link>
        </div>
      </div>

      {/* Runs past the bottom of the screen on purpose, so it's clear the page continues. */}
      <div className="on-dark relative h-[70svh] min-h-96 bg-ink text-white sm:h-[88svh]">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroFilm.poster}
          aria-label={heroFilm.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        >
          <source src={heroFilm.small} type="video/mp4" media="(max-width: 900px)" />
          <source src={heroFilm.large} type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className="btn-glass absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full sm:right-8 sm:top-8"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
          </svg>
        </button>
      </div>
    </section>
  )
}
