/* Single source of truth for personal details and navigation. */

export const profile = {
  name: "Abdur Rouf",
  email: "arouf@a1flows.com",
  whatsapp: "8801518980983",
  whatsappDisplay: "+880 1518-980983",
  location: "Bangladesh",
};

export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
  "Hi Abdur Rouf, I'd like to discuss a project.",
)}`;

export const social = {
  website: "https://a1flows.com",
  github: "https://github.com/arouf01",
  linkedin: "https://www.linkedin.com/in/abdur-rouf-ar/",
  fiverr: "https://fiverr.com/dev_abdur_rouf",
  facebook: "https://www.facebook.com/dev.abdur.rouf/",
};

/** The CV PDF, hosted on the A1 Flows WordPress uploads. */
export const cvUrl = "https://cms.a1flows.com/wp-content/uploads/2026/12/Abdur-Rouf-CV.pdf";

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Process", href: "#process" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#projects" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}
