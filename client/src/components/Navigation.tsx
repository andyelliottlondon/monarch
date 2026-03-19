/*
 * MONARCH UK — Navigation Component
 * Design: Monochrome Luxury Editorial
 * - White background, black text, uppercase Jost font
 * - Cormorant Garamond logo, thin horizontal rule beneath
 * - Right-aligned navigation links with underline hover effect
 * - Mobile hamburger menu
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Floors For Less", href: "/floors-for-less" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Colour Guide", href: "/colour-guide" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex flex-col items-start group">
              <span className="monarch-logo-title text-[#0a0a0a] group-hover:opacity-80 transition-opacity">
                MONARCH
              </span>
              <span className="monarch-logo-subtitle mt-0.5">
                HARDWOOD FLOORS &amp; DECKS UK
              </span>
              <div className="w-full h-px bg-[#0a0a0a] mt-1 opacity-30" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-[#0a0a0a] hover:text-[#0a0a0a] ${
                    location === link.href ? "active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-[#0a0a0a]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-24 px-8">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-3xl font-light text-[#0a0a0a] border-b border-gray-100 pb-4 transition-opacity hover:opacity-60 ${
                  location === link.href ? "opacity-60" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pb-12">
            <p className="font-body text-xs tracking-widest uppercase text-gray-400">
              Monarch Hardwood Floors &amp; Decks UK
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
