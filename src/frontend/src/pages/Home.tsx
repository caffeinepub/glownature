import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, FlaskConical, Leaf, Shield } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "../components/ProductCard";
import { useGetAllProducts } from "../hooks/useQueries";
import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    name: "Sophia R.",
    text: "GlowNature's Vitamin C serum completely transformed my skin. I've never felt more confident going makeup-free!",
    rating: 5,
    location: "New York, NY",
  },
  {
    name: "Maya T.",
    text: "Finally, skincare that's gentle on my sensitive skin and actually works. The moisturizer is absolutely divine.",
    rating: 5,
    location: "Austin, TX",
  },
  {
    name: "Priya K.",
    text: "I love that everything is organic and cruelty-free. The face wash leaves my skin so clean without stripping it.",
    rating: 5,
    location: "San Francisco, CA",
  },
];

const highlights = [
  {
    icon: Leaf,
    title: "100% Organic",
    desc: "Every ingredient is certified organic and ethically sourced from sustainable farms worldwide.",
  },
  {
    icon: Shield,
    title: "Cruelty Free",
    desc: "We never test on animals. Our products are certified cruelty-free by Leaping Bunny.",
  },
  {
    icon: FlaskConical,
    title: "Dermatologist Tested",
    desc: "Formulated and tested by leading dermatologists for safety across all skin types.",
  },
];

const skeletonKeys = ["sk1", "sk2", "sk3", "sk4"];

export function Home() {
  const { data: products = [] } = useGetAllProducts();
  const featuredProducts = products.slice(0, 4);
  const sectionRef = useReveal();

  return (
    <main ref={sectionRef as React.RefObject<HTMLElement>}>
      {/* Announcement bar */}
      <div className="bg-forest text-white text-center py-2.5 text-xs font-body font-medium tracking-wide">
        🌿 Free shipping on orders over $50 &nbsp;|&nbsp; 100% Natural
        Ingredients
      </div>

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 bg-blush text-forest text-xs font-body font-semibold px-4 py-1.5 rounded-pill">
                <Leaf className="h-3.5 w-3.5" />
                Pure. Natural. Radiant.
              </span>
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Natural Beauty
                <span className="block text-forest italic">Starts Here</span>
              </h1>
              <p className="font-body text-base text-muted-foreground leading-relaxed max-w-lg">
                Discover skincare crafted from nature's most powerful
                botanicals. Pure formulas, real results — because your skin
                deserves the best the earth has to offer.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="bg-forest text-white hover:bg-forest/90 rounded-pill px-8 py-3 font-body font-medium gap-2 hover:scale-105 transition-transform"
                  data-ocid="home.shop_now_button"
                >
                  <Link to="/products">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-forest text-forest hover:bg-forest hover:text-white rounded-pill px-8 py-3 font-body font-medium transition-all"
                  data-ocid="home.learn_more_button"
                >
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute inset-0 blob-shape bg-blush/60 scale-90" />
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl max-w-md w-full">
                <img
                  src="/assets/generated/hero-banner.dim_1200x700.jpg"
                  alt="Natural skincare products"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-0 bg-white rounded-2xl shadow-card p-3 z-20">
                <p className="font-display text-xs font-bold text-forest">
                  ✨ 10k+ Happy Customers
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-beige py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              Featured Products
            </h2>
            <p className="font-body text-muted-foreground max-w-md mx-auto">
              Handpicked bestsellers loved by thousands for their transformative
              results.
            </p>
          </div>
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, i) => (
                <div
                  key={product.id.toString()}
                  className={`reveal reveal-delay-${i + 1}`}
                >
                  <ProductCard product={product} index={i} />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skeletonKeys.map((k) => (
                <div
                  key={k}
                  className="bg-white rounded-2xl border border-border h-64 animate-pulse"
                  data-ocid="home.loading_state"
                />
              ))}
            </div>
          )}
          <div className="text-center mt-10 reveal">
            <Button
              asChild
              variant="outline"
              className="border-forest text-forest hover:bg-forest hover:text-white rounded-pill px-8 font-body"
              data-ocid="home.view_all_button"
            >
              <Link to="/products">
                View All Products <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Ingredient Highlights */}
      <section className="bg-beige-deep py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className={`flex flex-col items-center text-center gap-4 reveal reveal-delay-${i + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-sage flex items-center justify-center">
                  <item.icon className="h-7 w-7 text-forest" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blush/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              What Our Customers Say
            </h2>
            <p className="font-body text-muted-foreground">
              Real results, real people.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`bg-white rounded-2xl p-6 shadow-card reveal reveal-delay-${i + 1}`}
                data-ocid={`home.testimonial.${i + 1}`}
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].slice(0, t.rating).map((n) => (
                    <span key={n} className="text-amber-400 text-base">
                      ★
                    </span>
                  ))}
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-body font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-forest py-16">
        <div className="max-w-3xl mx-auto px-4 text-center reveal">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to start your glow journey?
          </h2>
          <p className="font-body text-white/80 mb-8">
            Join thousands of customers who've transformed their skin with
            nature.
          </p>
          <Button
            asChild
            className="bg-white text-forest hover:bg-white/90 rounded-pill px-10 py-3 font-body font-semibold hover:scale-105 transition-transform"
            data-ocid="home.cta_button"
          >
            <Link to="/products">Shop Now</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
