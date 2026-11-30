import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";
import { navLinks, profile, scrollToSection } from "@/data/site";
import { cn } from "@/lib/utils";

/** Floating dock-style navigation. */
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      // Scroll-spy: the last section whose top has passed the upper third wins.
      let current = "";
      navLinks.forEach((link) => {
        const element = document.querySelector(link.href);
        if (element && element.getBoundingClientRect().top <= window.innerHeight / 3) {
          current = link.href;
        }
      });
      // The last section may be too short to ever reach that line.
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      setActiveSection(atEnd ? navLinks[navLinks.length - 1].href : current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-card/85 shadow-card backdrop-blur-xl">
        <nav className="flex h-14 items-center justify-between gap-3 px-2">
          <a
            href="#home"
            onClick={(e) => go(e, "#home")}
            className="flex items-center gap-2.5 rounded-xl pr-2"
          >
            <Logo />
            <span className="font-display text-base font-bold lg:hidden xl:inline">
              {profile.name}
            </span>
          </a>

          <div className="hidden items-center lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-primary-foreground" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <span className="relative">{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle className="rounded-full" />
            <Button
              variant="gradient"
              className="hidden rounded-full px-5 font-semibold sm:inline-flex"
              onClick={() => scrollToSection("#contact")}
            >
              Hire Me
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="rounded-full lg:hidden"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1 border-t border-border p-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      activeSection === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-muted",
                    )}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
