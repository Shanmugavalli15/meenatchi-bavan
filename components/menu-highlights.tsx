"use client"

import { useState } from "react"
import Image from "next/image"
import { Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Meenachipuram+Velanpatti+Tamil+Nadu+624401"

type Item = {
  name: string
  price: string
}

const CATEGORIES: {
  id: string
  label: string
  image: string
  imageAlt: string
  items: Item[]
}[] = [
  {
    id: "breakfast",
    label: "Breakfast & Tiffin",
    image: "/images/idli-vada.png",
    imageAlt: "Soft steamed idli and crispy medu vada with chutney and sambar",
    items: [
      { name: "Idli (1 Pc)", price: "₹10" },
      { name: "Pongal", price: "₹35" },
      { name: "Poori (2 Pcs)", price: "₹35" },
      { name: "Chapathi (2 Pcs)", price: "₹30" },
      { name: "Medu Vada (1 Pc)", price: "₹8" },
      { name: "Paniyaram (4 Pcs)", price: "₹16" },
      { name: "Parotta (2 Pcs)", price: "₹30" },
      { name: "Sambar Vada (1 Pc)", price: "₹15" },
      { name: "Bonda (2 Pcs)", price: "₹12" },
    ],
  },
  {
    id: "dosa",
    label: "Dosa Specialties",
    image: "/images/ghee-roast-dosa.png",
    imageAlt: "Crispy golden ghee roast dosa served with chutneys and sambar",
    items: [
      { name: "Plain Dosa", price: "₹35" },
      { name: "SPL Dosa", price: "₹40" },
      { name: "Masala Dosa", price: "₹45" },
      { name: "Ghee Dosa", price: "₹50" },
      { name: "Rava Dosa", price: "₹40" },
      { name: "SPL Rava Dosa", price: "₹55" },
      { name: "Onion Rava Dosa", price: "₹45" },
      { name: "Onion Dosa", price: "₹45" },
    ],
  },
  {
    id: "lunch",
    label: "Lunch & Rice Meals",
    image: "/images/south-indian-thali.png",
    imageAlt: "Traditional South Indian vegetarian thali on a banana leaf",
    items: [
      { name: "Full Veg Meals", price: "₹65" },
      { name: "Parcel Meals", price: "₹70" },
      { name: "Curd Rice", price: "₹35" },
      { name: "Lemon Rice", price: "₹35" },
      { name: "Tomato Rice", price: "₹45" },
      { name: "Veg Biryani", price: "₹45" },
    ],
  },
  {
    id: "parotta",
    label: "Parotta & Indo-Chinese",
    image: "/images/evening-snacks.png",
    imageAlt: "Assorted hot South Indian snacks served fresh",
    items: [
      { name: "Chilli Parotta", price: "₹50" },
      { name: "Kothu Parotta", price: "₹55" },
      { name: "Veg Noodles", price: "₹50" },
      { name: "Mushroom Noodles", price: "₹60" },
      { name: "Paneer Noodles", price: "₹60" },
      { name: "Channa Masala", price: "₹50" },
    ],
  },
  {
    id: "beverages",
    label: "Sevagai & Beverages",
    image: "/images/filter-coffee.png",
    imageAlt: "Frothy South Indian filter coffee in a steel tumbler",
    items: [
      { name: "Lemon Sevagai / Tomato Sevagai", price: "₹50" },
      { name: "Tea / Coffee / Milk", price: "₹15" },
      { name: "Horlicks / Boost", price: "₹25" },
      { name: "Parcel Tea / Coffee / Milk", price: "₹25" },
      { name: "Cool Drinks (200ml / 500ml / 1.5L)", price: "₹12 / ₹35 / ₹80" },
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
            Our Real Menu
          </p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Fresh, Hot &amp; Honestly Priced
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Straight from our board — daily tiffin, dosas, meals, parottas and beverages.
          </p>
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

        {/* Panel */}
        <div className="mt-8 grid gap-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-5">
          {/* Category image */}
          <div className="relative min-h-[220px] lg:col-span-2">
            <Image
              src={current.image || "/placeholder.svg"}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Price list */}
          <div className="p-6 md:p-8 lg:col-span-3">
            <h3 className="font-serif text-2xl font-bold text-foreground">{current.label}</h3>
            <ul className="mt-4 divide-y divide-border">
              {current.items.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-pretty text-foreground">{item.name}</span>
                  <span className="shrink-0 font-semibold text-primary">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">
            All items are 100% pure vegetarian. Prices may vary slightly.
          </p>
          <Button
            render={<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            size="lg"
            className="h-12 bg-secondary px-6 text-base text-secondary-foreground hover:bg-secondary/90"
          >
            <Navigation className="h-5 w-5" aria-hidden="true" />
            Visit Us on the Highway
          </Button>
        </div>
      </div>
    </section>
  )
}
