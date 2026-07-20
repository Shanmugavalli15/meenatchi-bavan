"use client"

import { useState } from "react"
import Image from "next/image"
import { Download, Flame, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

type Item = {
  name: string
  desc: string
  price: string
  image: string
  badge?: string
}

const CATEGORIES: { id: string; label: string; items: Item[] }[] = [
  {
    id: "breakfast",
    label: "Breakfast Tiffin",
    items: [
      {
        name: "Crispy Ghee Roast Dosa",
        desc: "Golden, paper-crisp dosa served with 3 traditional chutneys & hot sambar.",
        price: "₹80",
        image: "/images/ghee-roast-dosa.png",
        badge: "Bestseller",
      },
      {
        name: "Fluffy Idli & Medu Vada Combo",
        desc: "Soft steamed idlis with crispy medu vada, coconut chutney & sambar.",
        price: "₹60",
        image: "/images/idli-vada.png",
      },
    ],
  },
  {
    id: "thali",
    label: "South Indian Thalis",
    items: [
      {
        name: "Traditional Veg South Indian Thali",
        desc: "Unlimited rice, sambar, vathal kuzhambu, rasam, poriyal, kootu & appalam.",
        price: "₹150",
        image: "/images/south-indian-thali.png",
        badge: "Unlimited",
      },
      {
        name: "Evening Tiffin Platter",
        desc: "A hearty mix of hot snacks and sides — perfect for a light meal on the go.",
        price: "₹90",
        image: "/images/evening-snacks.png",
      },
    ],
  },
  {
    id: "snacks",
    label: "Evening Snacks & Beverages",
    items: [
      {
        name: "Hot Evening Snacks Plate",
        desc: "Crispy pakoda, bonda & vada served fresh with green chutney and tea.",
        price: "₹50",
        image: "/images/evening-snacks.png",
      },
      {
        name: "Kumbakonam Degree Filter Coffee",
        desc: "Aromatic, frothy filter coffee brewed the authentic South Indian way.",
        price: "₹25",
        image: "/images/filter-coffee.png",
        badge: "Signature",
      },
    ],
  },
]

export function MenuHighlights() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0]

  return (
    <section id="menu" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Curated Menu Highlights
          </p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Fresh, Hot &amp; Daily Prepared
          </h2>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((cat) => {
            const selected = cat.id === active
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(cat.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors md:px-5 ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-primary"
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {current.items.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                    {item.badge === "Signature" ? (
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                    ) : (
                      <Flame className="h-3 w-3" aria-hidden="true" />
                    )}
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-bold text-foreground">{item.name}</h3>
                  <span className="shrink-0 rounded-md bg-primary/10 px-2.5 py-1 text-sm font-bold text-primary">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Button
            render={<a href="#location" />}
            nativeButton={false}
            size="lg"
            className="h-12 bg-secondary px-6 text-base text-secondary-foreground hover:bg-secondary/90"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            Download Complete Menu
          </Button>
        </div>
      </div>
    </section>
  )
}
