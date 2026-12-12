import { ChevronDown } from "lucide-react";
import { Reveal, Step } from "./Section";

const faqs = [
  {
    q: "What does a Zoho developer do?",
    a: "I set up and customize Zoho apps around your process: CRM modules, Creator applications, Deluge functions, workflow automation and integrations with other systems.",
  },
  {
    q: "Which Zoho apps do you work with?",
    a: "Zoho One, CRM, Creator, Flow, Books, Inventory, Desk, Analytics, Recruit, Projects, Forms, Sites and Commerce.",
  },
  {
    q: "Can you connect Zoho with third-party tools?",
    a: "Yes. I build integrations using REST APIs, webhooks and Zoho Flow, so data moves between Zoho and the tools you already use.",
  },
  {
    q: "Do you build custom apps in Zoho Creator?",
    a: "Yes, I develop custom business applications in Zoho Creator. Past builds include RFQ management, attendance tracking, order creation and site materials management applications.",
  },
  {
    q: "Do you also build WordPress websites?",
    a: "Yes. I design WordPress websites with Elementor and Breakdance, and extend them with custom CSS, HTML, JavaScript and PHP, custom themes and plugins. I also build web applications with React, Next.js, Node.js and NestJS.",
  },
  {
    q: "How do we get started?",
    a: "Send a short brief through the contact form, WhatsApp or Fiverr. We will discuss the requirements, timeline and budget before any work begins.",
  },
];

const FaqSection = () => (
  <Step id="faq" name="FAQ" title="Questions before we start">
    <Reveal>
      <div className="border-t border-border">
        {faqs.map((f) => (
          <details key={f.q} {...{ name: "faq" }} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-medium transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-2xl pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </Reveal>
  </Step>
);

export default FaqSection;
