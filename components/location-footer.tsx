import { MapPin, Clock, Phone, Navigation, Car, ShoppingBag, Utensils, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

const ADDRESS =
  "99 A, Dindigul - Natham - Singampunari-Tiruppattur-Karaikudi Rd, Meenachipuram, Velanpatti, Tamil Nadu 624401"
const MOBILE = "9486824442"
const LANDLINE = "04544-245045"
const MANAGER = "Mr. Nagaraj"
const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Meenachipuram+Velanpatti+Tamil+Nadu+624401"
const MAPS_EMBED =
  "https://www.google.com/maps?q=Meenachipuram+Velanpatti+Tamil+Nadu+624401&output=embed"

export function LocationFooter() {
  return (
    <section id="location" className="scroll-mt-20 bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Visit Us
          </p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Stop By &amp; Eat Fresh
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Address & contact */}
          <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-foreground">Our Address</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ADDRESS}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-foreground">Working Hours</p>
                <p className="mt-1 text-sm text-muted-foreground">Monday – Sunday: 7:00 AM – 10:00 PM</p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-foreground">Contact Us</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Mobile:{" "}
                  <a href={`tel:+91${MOBILE}`} className="font-medium text-primary hover:underline">
                    {MOBILE}
                  </a>
                </p>
                <p className="text-sm text-muted-foreground">
                  Landline:{" "}
                  <a
                    href={`tel:+91${LANDLINE.replace(/-/g, "").replace(/^0/, "")}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {LANDLINE}
                  </a>
                </p>
                <p className="text-sm text-muted-foreground">Manager: {MANAGER}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { icon: Utensils, label: "Dine-In" },
                { icon: ShoppingBag, label: "Takeaway" },
                { icon: Car, label: "Free Roadside Parking" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground"
                >
                  <Icon className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-2.5 pt-2 sm:flex-row">
              <Button
                render={<a href={MAPS_URL} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
                className="h-11 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </Button>
              <Button
                render={<a href={`tel:+91${MOBILE}`} />}
                nativeButton={false}
                variant="outline"
                className="h-11 border-primary/40 text-primary hover:bg-primary/5"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Restaurant
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <iframe
              title="Map showing Meenatchi Bavan location on the Dindigul-Natham-Karaikudi highway"
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center md:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Leaf className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-serif text-lg font-bold">Meenatchi Bavan</span>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-background/70">
            &copy; {new Date().getFullYear()} Meenatchi Bavan &middot; Pure Vegetarian Restaurant &middot;
            Built for Highway Diners &amp; Locals.
          </p>
        </div>
      </footer>
    </section>
  )
}
