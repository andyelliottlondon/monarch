/*
 * MONARCH UK — Footer Component
 * Design: Monochrome Luxury Editorial
 * - Black background, white text
 * - Social media icons
 * - Minimal layout matching original
 */

import { Link } from "wouter";
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col items-start mb-6">
              <span className="font-display font-light tracking-[0.25em] uppercase text-2xl text-white">
                MONARCH
              </span>
              <span className="font-body font-light tracking-[0.3em] uppercase text-[0.55rem] text-gray-400 mt-0.5">
                HARDWOOD FLOORS &amp; DECKS UK
              </span>
              <div className="w-full h-px bg-white mt-1 opacity-20" />
            </div>
            <p className="font-body font-light text-sm text-gray-400 leading-relaxed max-w-xs">
              Specialists in custom hardwood floors, designed to perfectly reflect your style and vision. One of the leading wood flooring companies in the UK.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-light tracking-[0.2em] uppercase text-xs text-gray-400 mb-6">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Home", href: "/" },
                { label: "Floors For Less", href: "/floors-for-less" },
                { label: "About", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Colour Guide", href: "/colour-guide" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body font-light text-sm text-gray-300 hover:text-white transition-colors tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-light tracking-[0.2em] uppercase text-xs text-gray-400 mb-6">
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3 text-sm text-gray-300 font-light">
              <p>United Kingdom</p>
              <a
                href="tel:+441234567890"
                className="hover:text-white transition-colors"
              >
                +44 (0) 1234 567 890
              </a>
              <a
                href="mailto:info@monarchfloorsuk.co.uk"
                className="hover:text-white transition-colors"
              >
                info@monarchfloorsuk.co.uk
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body font-light text-xs text-gray-500 tracking-wide">
            © {new Date().getFullYear()} Monarch Hardwood Floors &amp; Decks UK. All rights reserved.
          </p>
          <p className="font-body font-light text-xs text-gray-600 tracking-wide">
            Crafted with precision
          </p>
        </div>
      </div>
    </footer>
  );
}
