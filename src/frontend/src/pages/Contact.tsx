import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContactForm } from "../hooks/useQueries";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { mutate: submitForm, isPending } = useSubmitContactForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    submitForm(
      { name, email, message },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setEmail("");
          setMessage("");
        },
        onError: () => {
          toast.error("Failed to send. Please try again.");
        },
      },
    );
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-beige py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h1>
          <p className="font-body text-muted-foreground max-w-md mx-auto">
            We'd love to hear from you. Send us a message and we'll get back
            within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Send a Message
            </h2>

            {submitted ? (
              <div
                className="bg-sage/30 border border-sage rounded-2xl p-8 text-center"
                data-ocid="contact.success_state"
              >
                <div className="w-14 h-14 rounded-full bg-forest flex items-center justify-center mx-auto mb-4">
                  <Send className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-bold text-forest mb-2">
                  Message Sent!
                </h3>
                <p className="font-body text-muted-foreground">
                  Thank you for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <Button
                  className="mt-4 bg-forest text-white hover:bg-forest/90 rounded-pill"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.form"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="font-body text-sm font-medium"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl focus:ring-forest"
                    data-ocid="contact.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="font-body text-sm font-medium"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl"
                    data-ocid="contact.email_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="font-body text-sm font-medium"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="rounded-xl resize-none"
                    data-ocid="contact.message_textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-forest text-white hover:bg-forest/90 rounded-pill font-body font-medium gap-2"
                  data-ocid="contact.submit_button"
                >
                  {isPending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Contact Info
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-forest" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground text-sm">
                      Email Us
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      hello@glownature.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-forest" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-foreground text-sm">
                      Find Us
                    </p>
                    <p className="font-body text-sm text-muted-foreground">
                      123 Botanical Lane, Burlington, VT 05401
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                Follow Us
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center text-forest hover:bg-forest hover:text-white transition-all"
                  aria-label="Instagram"
                  data-ocid="contact.instagram_link"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center text-forest hover:bg-forest hover:text-white transition-all"
                  aria-label="X (Twitter)"
                  data-ocid="contact.twitter_link"
                >
                  <SiX className="h-4 w-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center text-forest hover:bg-forest hover:text-white transition-all"
                  aria-label="Facebook"
                  data-ocid="contact.facebook_link"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden bg-sage/20 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-forest/40 mx-auto mb-2" />
                <p className="font-body text-sm text-muted-foreground">
                  Burlington, Vermont
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
