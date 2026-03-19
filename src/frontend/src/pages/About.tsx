import { Globe, Heart, Leaf, Sparkles } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const values = [
  {
    icon: Leaf,
    title: "Purity First",
    desc: "Only the cleanest, most effective natural ingredients make it into our formulas.",
  },
  {
    icon: Heart,
    title: "Skin Wellness",
    desc: "We believe skincare is self-care — every product is designed to nurture body and soul.",
  },
  {
    icon: Globe,
    title: "Planet Positive",
    desc: "Sustainable sourcing, minimal packaging, and carbon-offset shipping.",
  },
  {
    icon: Sparkles,
    title: "Science + Nature",
    desc: "Botanicals meet dermatology — every formula is grounded in skin science.",
  },
];

export function About() {
  const sectionRef = useReveal();

  return (
    <main ref={sectionRef as React.RefObject<HTMLElement>}>
      {/* Hero */}
      <section className="bg-beige py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 bg-sage text-forest text-xs font-body font-semibold px-4 py-1.5 rounded-pill mb-6">
            <Leaf className="h-3.5 w-3.5" /> Our Story
          </span>
          <h1 className="font-display text-5xl font-bold text-foreground mb-6">
            Born from a Love of
            <span className="block text-forest italic">Nature's Gifts</span>
          </h1>
          <p className="font-body text-muted-foreground text-lg leading-relaxed">
            GlowNature was founded in 2019 by a small team of botanists and
            skincare enthusiasts who believed that the best ingredients don't
            come from a lab — they come from the earth.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 reveal">
              <h2 className="font-display text-4xl font-bold text-foreground">
                The GlowNature Story
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed">
                It started in a small kitchen in Vermont, where our founder
                Elena started experimenting with botanical oils and plant
                extracts after struggling with sensitive, reactive skin for
                years. Every drugstore product she tried was loaded with harsh
                chemicals that left her skin worse off than before.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                After two years of research and over 200 formulation trials,
                Elena created her first product: a gentle, organic face serum
                that finally gave her skin the calm, radiant glow she'd been
                searching for. Friends and family noticed immediately, and
                GlowNature was born.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Today, GlowNature is trusted by over 50,000 customers worldwide.
                Every product is still formulated with the same principles that
                guided Elena's very first batch: pure ingredients, transparent
                sourcing, and a deep respect for both skin and earth.
              </p>
            </div>
            <div className="relative reveal reveal-delay-2">
              <div className="blob-shape bg-blush w-full aspect-square absolute opacity-50" />
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="bg-sage rounded-3xl p-6 flex flex-col items-center text-center">
                  <span className="font-display text-4xl font-bold text-forest">
                    50k+
                  </span>
                  <span className="font-body text-sm text-forest/80">
                    Happy Customers
                  </span>
                </div>
                <div className="bg-blush rounded-3xl p-6 flex flex-col items-center text-center mt-8">
                  <span className="font-display text-4xl font-bold text-forest">
                    100%
                  </span>
                  <span className="font-body text-sm text-forest/80">
                    Organic
                  </span>
                </div>
                <div className="bg-beige rounded-3xl p-6 flex flex-col items-center text-center">
                  <span className="font-display text-4xl font-bold text-forest">
                    20+
                  </span>
                  <span className="font-body text-sm text-forest/80">
                    Products
                  </span>
                </div>
                <div className="bg-sage-deep/40 rounded-3xl p-6 flex flex-col items-center text-center mt-8">
                  <span className="font-display text-4xl font-bold text-forest">
                    5★
                  </span>
                  <span className="font-body text-sm text-forest/80">
                    Avg Rating
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-beige py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-bold text-foreground text-center mb-12 reveal">
            Mission & Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-card reveal">
              <div className="w-12 h-12 rounded-xl bg-forest flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                Our Mission
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                To make clean, effective skincare accessible to everyone —
                without compromise on purity, efficacy, or environmental
                responsibility. We craft every product as if it's going on our
                own skin, because it is.
              </p>
            </div>
            <div className="bg-forest rounded-2xl p-8 shadow-card reveal reveal-delay-2">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-3">
                Our Vision
              </h3>
              <p className="font-body text-white/80 leading-relaxed">
                A world where clean beauty is the standard, not the exception —
                where every person can achieve radiant, healthy skin using
                ingredients that are as good for the planet as they are for
                their face.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-bold text-foreground text-center mb-12 reveal">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`bg-beige rounded-2xl p-6 text-center reveal reveal-delay-${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-sage-deep/30 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="h-6 w-6 text-forest" />
                </div>
                <h4 className="font-display font-semibold text-foreground mb-2">
                  {v.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
