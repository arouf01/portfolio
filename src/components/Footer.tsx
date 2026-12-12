import {
  ExternalLink,
  Facebook,
  FileText,
  Github,
  Globe,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import Logo from "@/components/Logo";
import { cvUrl, profile, social, whatsappUrl } from "@/data/site";

const socials = [
  { icon: FileText, href: cvUrl, label: "Download CV (PDF)" },
  { icon: Globe, href: social.website, label: "Website: a1flows.com" },
  { icon: MessageCircle, href: whatsappUrl, label: "WhatsApp" },
  { icon: Github, href: social.github, label: "GitHub" },
  { icon: Linkedin, href: social.linkedin, label: "LinkedIn" },
  { icon: ExternalLink, href: social.fiverr, label: "Fiverr" },
  { icon: Facebook, href: social.facebook, label: "Facebook" },
];

const Footer = () => (
  <footer className="border-t border-border pb-24 pt-8 sm:pb-8">
    <div className="wrap flex flex-col items-center justify-between gap-5 md:flex-row md:px-20">
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Logo />
        <span>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
      </div>
      <div className="flex gap-2">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
