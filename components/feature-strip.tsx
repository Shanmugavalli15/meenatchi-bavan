import { Sprout, Zap, Utensils, Car } from "lucide-react"

const FEATURES = [
  {
    icon: Sprout,
    title: "100% Pure Veg & Vegan Options",
    desc: "Every dish is vegetarian, with plenty of vegan-friendly choices.",
  },
  {
    icon: Zap,
    title: "Fast & Friendly Highway Service",
    desc: "Quick service so travelers can eat fresh and get back on the road.",
  },
  {
    icon: Utensils,
    title: "All-You-Can-Eat South Indian Thalis",
    desc: "Unlimited rice and sides on a traditional banana leaf spread.",
  },
  {
    icon: Car,
    title: "Convenient Roadside Stop & Parking",
    desc: "Easy highway access with free parking for cars and buses.",
  },
]

export function FeatureStrip() {
  return (
    <section className="border-y border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold leading-snug text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
