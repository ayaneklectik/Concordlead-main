"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme-preference", nextTheme);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-border/50 shadow-sm py-3" : "bg-background/90 backdrop-blur-md border-b border-border/50 py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="brand-mark flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white font-bold text-sm group-hover:bg-emerald transition-colors">
            CL
          </div>
          <span className="brand-name text-lg font-semibold text-navy tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate transition-colors hover:text-emerald after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-emerald after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button type="button" className="theme-toggle relative" onClick={toggleTheme} aria-label="Toggle light and dark theme">
            <Sun className="theme-toggle__sun" aria-hidden="true" />
            <Moon className="theme-toggle__moon" aria-hidden="true" />
          </button>
          <Button href="/contact" size="sm">
            Book Discovery Call
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button type="button" className="theme-toggle relative" onClick={toggleTheme} aria-label="Toggle light and dark theme"><Sun className="theme-toggle__sun" aria-hidden="true" /><Moon className="theme-toggle__moon" aria-hidden="true" /></button>
          <button type="button" className="p-2 text-navy" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-border"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-navy"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/contact" className="mt-3 w-full">
                Book Discovery Call
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
