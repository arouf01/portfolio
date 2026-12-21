import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Facebook,
  Github,
  Linkedin,
  Lock,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { profile, social, whatsappUrl } from "@/data/site";
import { Reveal, Step } from "./Section";
import { Wire } from "./flow/FlowNode";
import TurnstileWidget from "./TurnstileWidget";

// Cloudflare Turnstile site key (public by design); override at build time with
// VITE_TURNSTILE_SITE_KEY. An empty key switches the check off. The flow behind
// the webhook drops anything without a valid token, and the webhook always
// answers "Accepted", so handleSubmit never sends without one.
const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAG5-TMV_Hi1T4eAc";

const contactLinks = [
  { icon: MessageCircle, label: "WhatsApp", value: profile.whatsappDisplay, href: whatsappUrl },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: ExternalLink, label: "Fiverr", value: "dev_abdur_rouf", href: social.fiverr },
  { icon: Linkedin, label: "LinkedIn", value: "abdur-rouf-ar", href: social.linkedin },
  { icon: Github, label: "GitHub", value: "arouf01", href: social.github },
  { icon: Facebook, label: "Facebook", value: "dev.abdur.rouf", href: social.facebook },
];

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileFailed, setTurnstileFailed] = useState(false);
  // Bumped to mount a fresh widget (a token works only once).
  const [turnstileRun, setTurnstileRun] = useState(0);

  const handleTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
    if (token) setTurnstileFailed(false);
  }, []);
  const handleTurnstileFail = useCallback(() => setTurnstileFailed(true), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      toast.error(
        turnstileFailed
          ? `The security check could not load. Please turn off any content blocker for this page, or email me at ${profile.email}.`
          : `Please wait a moment for the security check to finish, then send again. If it keeps failing, email me at ${profile.email}.`,
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // Send as URL-encoded form data so this stays a CORS "simple request"
      // (no preflight) and populates PHP's $_POST for the Bit Integrations
      // webhook. We use mode: "no-cors" because the WordPress endpoint does
      // not return Access-Control-Allow-Origin headers — the request is still
      // delivered, but the response is opaque so we can't read its status.
      const payload = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        source: "Portfolio Contact Form",
        timestamp: new Date().toISOString(),
        turnstileToken: turnstileToken ?? "",
      });

      await fetch(
        "https://cms.a1flows.com/wp-json/bit-pi/v1/webhook/callback/34d10e6b-4abf-40e7-8968-5aea12ab2852",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: payload,
        },
      );

      toast.success("Message sent successfully! I will get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Webhook error:", error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
      // The token is spent once the flow verifies it; get a fresh one.
      setTurnstileToken(null);
      setTurnstileRun((n) => n + 1);
    }
  };

  return (
    <Step
      id="contact"
     
      name="Your trigger"
      title="Start the flow"
      lead="Send a brief and it comes straight to me. Prefer chat? Use any direct channel."
    >
      <Reveal>
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border-2 border-primary/40 bg-card p-6 shadow-card-hover md:p-8"
        >
          <p className="mb-6 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
            <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
            Trigger · new project brief
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                Your Name
              </label>
              <Input
                id="name"
                autoComplete="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="h-12 rounded-xl bg-background"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                Your Email
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="h-12 rounded-xl bg-background"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                Project details
              </label>
              <Textarea
                id="message"
                placeholder="What do you need built? Share your goal, timeline and budget if decided."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="resize-none rounded-xl bg-background"
              />
            </div>
            {TURNSTILE_SITE_KEY && (
              <div className="sm:col-span-2">
                <TurnstileWidget
                  key={turnstileRun}
                  siteKey={TURNSTILE_SITE_KEY}
                  onToken={handleTurnstileToken}
                  onFail={handleTurnstileFail}
                />
                {turnstileFailed && (
                  <p role="alert" className="text-xs text-destructive">
                    The security check could not load. Please turn off any content
                    blocker for this page and reload, or email me at {profile.email}.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Button
              type="submit"
              variant="gradient"
              size="lg"
              className="rounded-full font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="h-5 w-5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                  />
                  Sending
                </>
              ) : (
                <>
                  Send Message
                  <Send />
                </>
              )}
            </Button>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" /> Your details are only used to reply to you.
            </p>
          </div>
        </form>

        <Wire active />

        <div className="rounded-3xl border border-dashed border-primary/40 p-5">
          <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Or connect directly
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <link.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{link.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">{link.value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Step>
  );
};

export default ContactSection;
