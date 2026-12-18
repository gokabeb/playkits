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
    "mt-1.5 w-full rounded-lg border border-ink/40 bg-white px-4 py-3 text-base"

  return (
    <section id="inquire" aria-labelledby="partners-title" className="wrap scroll-mt-24 py-28">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="partners-title" className="title">
            For clinics, shelters, and schools
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            We work through organizations that already know the children they serve. A partnership comes with:
          </p>
          <ul className="mt-6 space-y-3">
            {packingList.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg">
                <svg aria-hidden viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 13l4.5 4.5L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form
          className="rounded-lg bg-sky p-6 sm:p-10 lg:col-span-6 lg:col-start-7"
          onSubmit={(e) => {
            e.preventDefault()
            window.location.href = buildMailto(form)
          }}
        >
          <p className="text-2xl font-semibold tracking-tight">Write to Karan</p>
          <label className="mt-6 block">
            <span className="font-medium">Your name</span>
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
            <span className="font-medium">Organization</span>
            <input
              name="org"
              autoComplete="organization"
              className={field}
              value={form.org}
              onChange={(e) => setForm({ ...form, org: e.target.value })}
            />
          </label>
          <label className="mt-4 block">
            <span className="font-medium">What would you like to do together?</span>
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
            className="btn btn-ink mt-6"
          >
            Open in my email
          </button>
          <p className="mt-4 text-sm text-ink-soft">
            This opens your email app with the message ready to send. You can also write to{" "}
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
            .
          </p>
        </form>
      </div>
    </section>
  )
}
