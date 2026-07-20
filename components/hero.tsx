import Image from "next/image"
import { Star, UtensilsCrossed, Navigation, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Meenachipuram+Velanpatti+Tamil+Nadu+624401"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        {/* Copy */}
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-secondary">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            100% Pure Veg • Highway Dining • Rated 3.8★ by 1,200+ Diners
          </span>

          <h1 className="mt-5 text-balance font-serif text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            Authentic Pure Veg Comfort on the Highway.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Freshly made daily tiffin starting at ₹8, crispy dosas, Paniyaram, Chilli Parotta,
            noodles, and piping-hot meals served fast for travelers and families.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              render={<a href="#menu" />}
              nativeButton={false}
              size="lg"
              className="h-12 bg-primary px-6 text-base text-primary-foreground hover:bg-primary/90"
            >
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
              View Today&apos;s Menu
            </Button>
            <Button
              render={<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="h-12 border-secondary/40 px-6 text-base text-secondary hover:bg-secondary/5"
            >
              <Navigation className="h-5 w-5" aria-hidden="true" />
              Get Highway Directions
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
              3.8 &middot; 1,200+ Diners
            </span>
            <span className="hidden h-4 w-px bg-border sm:inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
              Open Daily 7 AM – 10 PM
            </span>
          </div>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-sm">
            <Image
              src="/images/ghee-roast-dosa.png"
              alt="Crispy golden ghee roast dosa served with chutneys and sambar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border shadow-sm">
            <Image
              src="/images/south-indian-thali.png"
              alt="Traditional South Indian vegetarian thali on a banana leaf"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border shadow-sm">
            <Image
              src="/images/filter-coffee.png"
              alt="Steaming South Indian filter coffee in a steel tumbler"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
