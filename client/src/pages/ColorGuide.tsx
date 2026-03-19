/*
 * MONARCH UK — Colour Guide Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "wouter";

const HERO_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_living_room-nF7QpZ3QF9bb3JbdGyEkNr.webp";
const HERO_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_bedroom-ExdpRbi4exofVPm7ZDRKif.webp";
const CHEVRON_CLOSE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_closeup-TXtkn3yKfFaK86AdyTvvx2.webp";

const colours = [
  {
    id: "natural",
    name: "Natural Oak",
    hex: "#C8A97E",
    light: "#e8d5b8",
    desc: "The purest expression of European oak. Warm blonde tones with a gentle grain, this finish lets the natural beauty of the wood speak for itself.",
    rooms: "Living rooms, bedrooms, open-plan spaces",
    img: HERO_LIVING,
  },
  {
    id: "brushed",
    name: "Brushed & Oiled",
    hex: "#B8956A",
    light: "#d4b896",
    desc: "A wire-brushed texture reveals the wood's natural grain structure, finished with a penetrating oil for a matte, tactile surface that ages beautifully.",
    rooms: "Hallways, kitchens, dining rooms",
    img: CHEVRON_CLOSE,
  },
  {
    id: "smoked",
    name: "Smoked Oak",
    hex: "#7A6248",
    light: "#a08060",
    desc: "A fuming process darkens the tannins in the oak, creating rich, warm brown tones with exceptional depth. Sophisticated and timeless.",
    rooms: "Studies, dining rooms, master bedrooms",
    img: HERO_BEDROOM,
  },
  {
    id: "white-oiled",
    name: "White Oiled",
    hex: "#E8E0D4",
    light: "#f0ece4",
    desc: "A white oil treatment lightens the wood's natural tones, creating a Scandinavian-inspired pale finish that maximises light in any space.",
    rooms: "Bedrooms, bathrooms, coastal interiors",
    img: HERO_LIVING,
  },
  {
    id: "grey",
    name: "Grey Washed",
    hex: "#9A9A9A",
    light: "#c0c0c0",
    desc: "A contemporary grey wash creates a cool, sophisticated surface that pairs beautifully with modern British interiors and industrial aesthetics.",
    rooms: "Contemporary homes, offices, retail spaces",
    img: HERO_BEDROOM,
  },
  {
    id: "dark",
    name: "Dark Walnut",
    hex: "#3D2B1F",
    light: "#6b4c38",
    desc: "A deep, dark stain transforms European oak into a dramatic statement floor. Rich and luxurious, it creates a striking contrast with light walls.",
    rooms: "Dining rooms, bars, luxury apartments",
    img: CHEVRON_CLOSE,
  },
];

export default function ColorGuide() {
  useScrollReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [active, setActive] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-[#0a0a0a] py-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Find Your Finish
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              Colour Guide
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl reveal">
            <p className="font-body font-light text-sm text-gray-600 leading-relaxed">
              Choosing the right colour and finish is one of the most important decisions in your flooring project. Our colour guide helps you explore the full range of finishes available, from pale natural oak to deep smoked tones.
            </p>
          </div>
        </div>
      </section>

      {/* Colour Swatches */}
      <section className="pb-8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap gap-3 mb-12">
            {colours.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 px-4 py-3 border transition-all ${
                  active === i ? "border-[#0a0a0a]" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div
                  className="w-6 h-6 flex-shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-body font-light text-xs tracking-wide text-[#0a0a0a]">
                  {c.name}
                </span>
              </button>
            ))}
          </div>

          {/* Active Colour Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="img-overlay reveal-left">
              <img
                src={colours[active].img}
                alt={colours[active].name}
                className="w-full object-cover"
                style={{ height: "500px" }}
              />
            </div>
            <div className="reveal-right">
              <div
                className="w-16 h-16 mb-6 border border-gray-100"
                style={{ backgroundColor: colours[active].hex }}
              />
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a] mb-4">
                {colours[active].name}
              </h2>
              <div className="monarch-divider mb-6" />
              <p className="font-body font-light text-sm text-gray-600 leading-relaxed mb-6">
                {colours[active].desc}
              </p>
              <div className="border-l-2 border-[#c8a97e] pl-4 mb-8">
                <p className="font-body font-light text-xs tracking-widest uppercase text-gray-400 mb-1">
                  Recommended Rooms
                </p>
                <p className="font-body font-light text-sm text-[#0a0a0a]">
                  {colours[active].rooms}
                </p>
              </div>
              <Link href="/contact" className="btn-monarch">
                <span>Request a Sample</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Colour Strip */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex h-24 overflow-hidden reveal">
            {colours.map((c) => (
              <div
                key={c.id}
                className="flex-1 transition-all duration-500"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
