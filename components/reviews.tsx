import { Star, Quote } from "lucide-react"

const REVIEWS = [
  {
    quote:
      "Outstanding value for money! Idli for ₹10 and delicious Paniyaram (4 pcs) for just ₹16. Authentic taste and fast service.",
    name: "Sathiya S.",
    tag: "Local Guide",
  },
  {
    quote:
      "Great pitstop on the Dindigul-Karaikudi highway. Highly recommend their Chilli Parotta and SPL Rava Dosa. Sambar and chutneys taste fresh!",
    name: "Vignesh K.",
    tag: "Highway Traveler",
  },
  {
    quote:
      "Very affordable pure veg meals (₹65). Clean environment, ample parking space, and family-friendly atmosphere.",
    name: "Priya R.",
    tag: "Family Diner",
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Customer Proof
          </p>
          <h2 className="mt-2 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            What Highway Travelers &amp; Locals Say
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground">
            <span className="flex items-center gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
              ))}
              <Star className="h-4 w-4 fill-primary/40 text-primary" aria-hidden="true" />
            </span>
            3.8 rating from 1,200+ reviews
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-primary/30" aria-hidden="true" />
              <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-foreground">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{review.name}</p>
                <p className="text-sm text-secondary">{review.tag}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
