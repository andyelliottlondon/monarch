/*
 * MONARCH UK — Gallery Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { X } from "lucide-react";

const HERO_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_living_room-nF7QpZ3QF9bb3JbdGyEkNr.webp";
const HERO_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_bedroom-ExdpRbi4exofVPm7ZDRKif.webp";
const HERO_HALLWAY = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_hallway-Uh96DxN5tFpSZijFqyceUD.webp";
const CHEVRON_CLOSE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_closeup-TXtkn3yKfFaK86AdyTvvx2.webp";
const GALLERY_1 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery1_6917fec1.jpg";
const GALLERY_2 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery2_7b93f17b.jpg";
const GALLERY_3 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery3_eba484c9.jpg";
const GALLERY_5 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery5_f5074edd.jpg";
const GALLERY_7 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery7_b4ea833e.jpg";
const GALLERY_8 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery8_3dbf8ae0.jpg";
const GALLERY_9 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery9_5e98d004.jpg";
const GALLERY_10 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery10_2602bf0d.jpg";
const ORIG_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_floor_8b0af114.jpg";
const ORIG_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_room_36a85a42.jpg";

const projects = [
  {
    title: "Chevron Pattern",
    location: "Kensington, London",
    category: "Residential",
    images: [HERO_LIVING, CHEVRON_CLOSE, GALLERY_1],
  },
  {
    title: "Herringbone Suite",
    location: "Chelsea, London",
    category: "Residential",
    images: [ORIG_BEDROOM, ORIG_LIVING, GALLERY_2],
  },
  {
    title: "Luxury Tower Apartment",
    location: "Canary Wharf, London",
    category: "Residential",
    images: [GALLERY_3, HERO_BEDROOM, GALLERY_5],
  },
  {
    title: "Country Estate",
    location: "Cotswolds",
    category: "Residential",
    images: [HERO_HALLWAY, GALLERY_7, GALLERY_8],
  },
  {
    title: "Boutique Hotel",
    location: "Edinburgh",
    category: "Commercial",
    images: [GALLERY_9, GALLERY_10, HERO_LIVING],
  },
  {
    title: "Restaurant Interior",
    location: "Manchester",
    category: "Commercial",
    images: [GALLERY_2, GALLERY_3, CHEVRON_CLOSE],
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "I couldn't be happier with the flooring Monarch installed in our home. The craftsmanship, the attention to detail, and the luxurious finish are unmatched.",
  },
  {
    name: "James H.",
    text: "Monarch Hardwood Floors exceeded our expectations. They delivered a truly bespoke flooring solution that perfectly matched our interior design vision.",
  },
  {
    name: "Emma R.",
    text: "We chose Monarch for our home renovation project, and it was one of the best decisions we made. The flooring looks stunning.",
  },
  {
    name: "Oliver T.",
    text: "What impressed me most was Monarch's commitment to quality and their ability to customise designs. Truly a premium service!",
  },
];

export default function Gallery() {
  useScrollReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<{ img: string; title: string } | null>(null);

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-[#0a0a0a] py-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Our Portfolio
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              Projects
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl reveal">
            <p className="font-body font-light text-sm text-gray-600 leading-relaxed">
              Our flooring solutions are trusted in projects of all sizes — from elegant homes to high-end commercial spaces, in collaboration with top architects and designers. Each project is a reflection of our commitment to quality, detail, and design flexibility.
            </p>
          </div>

          {/* Filter */}
          <div className="flex gap-6 mt-10 border-b border-gray-200 pb-0">
            {["All", "Residential", "Commercial"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-body font-light text-xs tracking-widest uppercase pb-4 border-b-2 transition-all ${
                  filter === cat
                    ? "border-[#0a0a0a] text-[#0a0a0a]"
                    : "border-transparent text-gray-400 hover:text-[#0a0a0a]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                <div className="img-overlay mb-4 cursor-pointer" onClick={() => setLightbox({ img: project.images[0], title: project.title })}>
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full object-cover"
                    style={{ height: "300px" }}
                  />
                </div>
                <div className="flex gap-2 mb-4">
                  {project.images.slice(1).map((img, j) => (
                    <div
                      key={j}
                      className="flex-1 img-overlay cursor-pointer"
                      onClick={() => setLightbox({ img, title: project.title })}
                    >
                      <img
                        src={img}
                        alt={`${project.title} ${j + 2}`}
                        className="w-full object-cover"
                        style={{ height: "80px" }}
                      />
                    </div>
                  ))}
                </div>
                <p className="font-body font-light text-xs tracking-widest uppercase text-gray-400 mb-1">
                  {project.category} · {project.location}
                </p>
                <h3 className="font-display text-xl font-light text-[#0a0a0a]">
                  {project.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-14 reveal">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Client Reviews
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white">
              Reviews
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="border border-gray-800 p-8 reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="text-[#c8a97e] text-sm">★</span>
                  ))}
                </div>
                <p className="font-body font-light text-sm text-gray-400 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <p className="font-body font-medium text-xs tracking-widest uppercase text-white">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={28} />
          </button>
          <img
            src={lightbox.img}
            alt={lightbox.title}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  );
}
