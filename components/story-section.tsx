import Image from "next/image"
import { Leaf, HeartHandshake } from "lucide-react"

export function StorySection() {
  return (
    <section id="story" className="scroll-mt-20 border-y border-border bg-muted/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-sm lg:order-1">
          <Image
            src="/images/restaurant-interior.png"
            alt="Warm, clean interior of Meenatchi Bavan restaurant with families dining"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Our Story</p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            A Trusted Pitstop for Highway Travelers &amp; Families
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Perched on the Dindigul–Natham–Karaikudi route, Meenatchi Bavan has fed thousands of
            hungry travelers, families, and locals with honest, home-style South Indian cooking. Every
            dish is prepared fresh through the day using traditional recipes and pure vegetarian
            ingredients.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3 rounded-xl border border-border bg-card p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Freshly Made Daily</p>
                <p className="text-sm text-muted-foreground">Cooked in small batches, never stale.</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-xl border border-border bg-card p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Affordable for All</p>
                <p className="text-sm text-muted-foreground">Hearty meals from just ₹1–200.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
