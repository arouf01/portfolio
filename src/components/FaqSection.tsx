import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
    a: "Yes. Past builds include RFQ management, attendance tracking, order creation and site materials management applications.",
  },
  {
    q: "Do you also build websites?",
    a: "Yes. I design WordPress websites with custom themes and plugins, and I build web applications with React, Next.js, Node.js and NestJS.",
  },
  {
    q: "How do we get started?",
    a: "Send a short brief through the contact form, WhatsApp or Fiverr. We will discuss the requirements, timeline and budget before any work begins.",
  },
];

const FaqSection = () => (
  <Step id="faq" number={6} name="FAQ" title="Questions before we start">
    <Reveal>
      <Accordion type="single" collapsible className="border-t border-border">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="gap-4 py-5 text-left font-display text-lg font-medium hover:text-primary hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  </Step>
);

export default FaqSection;
