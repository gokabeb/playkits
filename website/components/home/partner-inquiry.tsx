"use client"

import { useState } from "react"
import { buildMailto } from "@/lib/mailto"
import { site } from "@/lib/site"

const packingList = [
  "Playkits for the children you serve",
  "Training for your frontline staff",
  "Activity cards that show how to use each tool",
  "A support call every quarter for the first year",
]

export function PartnerInquiry() {
  const [form, setForm] = useState({ name: "", org: "", message: "" })
  const field =
    "mt-1.5 w-full rounded-sm border-[1.5px] border-ink bg-paper px-3 py-2.5 text-base outline-none focus-visible:border-terracotta"

  return (
    <section id="inquire" aria-labelledby="partners-title" className="mx-auto max-w-[88rem] scroll-mt-24 px-4 py-28 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="partners-title" className="font-display text-5xl leading-[0.95] sm:text-6xl">
            For clinics, shelters, and schools
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            We work through organizations that already know the children they serve. A partnership comes with:
          </p>
          <ul className="mt-6 space-y-3">
            {packingList.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg">
                <svg aria-hidden viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0">
                  <rect x="2.5" y="3" width="18" height="18" rx="1.5" fill="none" stroke="var(--ink)" strokeWidth="1.5" transform="rotate(-3 12 12)" />
                  <path d="M6 12.5 L 10.5 17 L 21 4.5" fill="none" stroke="var(--terracotta)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form
          className="grain paper-shadow relative rotate-[0.6deg] border-[1.5px] border-ink bg-paper p-6 sm:p-8 lg:col-span-6 lg:col-start-7"
          onSubmit={(e) => {
            e.preventDefault()
            window.location.href = buildMailto(form)
          }}
        >
          <p className="font-display text-2xl">Write to Karan</p>
          <label className="mt-6 block">
            <span className="text-sm text-ink-soft">Your name</span>
            <input
              required
              name="name"
              autoComplete="name"
              className={field}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm text-ink-soft">Organization</span>
            <input
              name="org"
              autoComplete="organization"
              className={field}
              value={form.org}
              onChange={(e) => setForm({ ...form, org: e.target.value })}
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm text-ink-soft">What would you like to do together?</span>
            <textarea
              required
              name="message"
              rows={4}
              className={field}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button
            type="submit"
            className="paper-shadow lift mt-6 rounded-full border-[1.5px] border-ink bg-terracotta px-7 py-3 font-medium text-paper"
          >
            Open in my email
          </button>
          <p className="mt-4 text-sm text-ink-soft">
            This opens your email app with the message ready to send. You can also write to{" "}
            <a href={`mailto:${site.email}`} className="ink-link">
              {site.email}
            </a>
            .
          </p>
        </form>
      </div>
    </section>
  )
}
