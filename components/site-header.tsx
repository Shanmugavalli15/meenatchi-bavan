"use client"

import { useState } from "react"
import { Leaf, MapPin, Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { label: "Menu Highlights", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
]

const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Meenachipuram+Velanpatti+Tamil+Nadu+624401"
const PHONE = "tel:+910000000000"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-bold tracking-tight text-foreground md:text-xl">
              Meenatchi Bavan
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-secondary">
              Pure Veg Kitchen
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            render={<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Get Directions
          </Button>
          <Button
            render={<a href={PHONE} />}
            nativeButton={false}
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/5"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Restaurant
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-foreground hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5 pb-1">
              <Button
                render={<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Directions
              </Button>
              <Button
                render={<a href={PHONE} />}
            nativeButton={false}
                variant="outline"
                className="border-primary/40 text-primary hover:bg-primary/5"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
