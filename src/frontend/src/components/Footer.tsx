import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { Facebook, Heart, Instagram, Leaf, Twitter } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { useSubscribeNewsletter } from "../hooks/useQueries";

export function Footer() {
  const [email, setEmail] = useState("");
  const { mutate: subscribe, isPending } = useSubscribeNewsletter();
  const currentYear = new Date().getFullYear();

  const handleSubscribe = () => {
    if (!email) return;
    subscribe(email, {
      onSuccess: () => {
        toast.success("Subscribed!", {
          description: "Thank you for joining our community.",
        });
        setEmail("");
      },
      onError: () => {
        toast.error("Failed to subscribe. Please try again.");
      },
    });
  };

  return (
    <footer className="bg-beige-deep border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-5 w-5 text-forest" />
              <span className="font-display text-xl font-bold text-forest">
                GlowNature
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Crafted with nature's finest ingredients for radiant, healthy skin
              you'll love.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-forest transition-colors"
                aria-label="Instagram"
                data-ocid="footer.instagram_link"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-forest transition-colors"
                aria-label="X (Twitter)"
                data-ocid="footer.twitter_link"
              >
                <SiX className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-forest transition-colors"
                aria-label="Facebook"
                data-ocid="footer.facebook_link"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "Products", to: "/products" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-muted-foreground hover:text-forest transition-colors"
                    data-ocid="footer.quick_link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Customer Service
            </h4>
            <ul className="space-y-2">
              {[
                "Shipping & Returns",
                "FAQ",
                "Privacy Policy",
                "Terms & Conditions",
              ].map((item) => (
                <li key={item}>
                  <span className="font-body text-sm text-muted-foreground cursor-pointer hover:text-forest transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Stay in Touch
            </h4>
            <p className="font-body text-sm text-muted-foreground mb-3">
              Get skincare tips and exclusive offers delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                className="rounded-xl text-sm"
                data-ocid="footer.newsletter_input"
              />
              <Button
                onClick={handleSubscribe}
                disabled={isPending}
                className="bg-forest text-white hover:bg-forest/90 rounded-pill text-sm whitespace-nowrap"
                data-ocid="footer.subscribe_button"
              >
                {isPending ? "..." : "Subscribe"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-muted-foreground">
            © {currentYear} GlowNature. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
            Built with <Heart className="h-3 w-3 fill-blush text-blush" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-forest transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
