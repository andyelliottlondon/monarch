/*
 * MONARCH UK — Home Page
 * Design: Monochrome Luxury Editorial
 * Sections:
 * 1. Hero — full-width black band + split layout (image left, text right)
 * 2. Why Choose Us — dark feature box with bullet USPs
 * 3. Discover Section — "Discover floors that feel like home" with two images
 * 4. Products Teaser — three product categories
 * 5. Gallery Preview — masonry-style grid
 * 6. Testimonials — reviews section
 * 7. CTA Banner — full-width dark CTA
 */

import { useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const HERO_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_living_room-nF7QpZ3QF9bb3JbdGyEkNr.webp";
const HERO_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_bedroom-ExdpRbi4exofVPm7ZDRKif.webp";
const HERO_HALLWAY = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_hallway-Uh96DxN5tFpSZijFqyceUD.webp";
const CHEVRON_CLOSE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_closeup-TXtkn3yKfFaK86AdyTvvx2.webp";
const DARK_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/dark_hero_bg-ThMZjePTeYEukAwdc5cUah.webp";

// Original site images
const ORIG_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_floor_8b0af114.jpg";
const ORIG_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_room_36a85a42.jpg";
const ORIG_CHEVRON = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/bedroom_floor_9c496200.jpg";
const GALLERY_1 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery1_6917fec1.jpg";
const GALLERY_2 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery2_7b93f17b.jpg";
const GALLERY_3 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery3_eba484c9.jpg";
const GALLERY_5 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery5_f5074edd.jpg";
const GALLERY_7 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery7_b4ea833e.jpg";
const GALLERY_8 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery8_3dbf8ae0.jpg";

const testimonials = [
  {
    name: "Sarah M.",
    text: "I couldn't be happier with the flooring Monarch installed in our home. The craftsmanship, the attention to detail, and the luxurious finish are unmatched. From consultation to installation, the team was professional and easy to work with. Highly recommended!",
  },
  {
    name: "James H.",
    text: "Monarch Hardwood Floors exceeded our expectations. They delivered a truly bespoke flooring solution that perfectly matched our interior design vision. The quality of the oak is superb, and their team was punctual, polite, and knowledgeable throughout the process.",
  },
  {
    name: "Emma R.",
    text: "We chose Monarch for our home renovation project, and it was one of the best decisions we made. The flooring looks stunning, and the entire team was incredibly responsive and accommodating. Thank you for turning our ideas into reality!",
  },
  {
    name: "Oliver T.",
    text: "What impressed me most was Monarch's commitment to quality and their ability to customise designs. The parquet installation we chose turned out to be the highlight of our home. Every guest notices it. Truly a premium service!",
  },
];

export default function Home() {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ===== HERO SECTION ===== */}
      {/* Matches original: black band at top, then split layout */}
      <section className="pt-[72px]">
        {/* Black top band */}
        <div className="bg-[#0a0a0a] h-32 md:h-48 w-full" />

        {/* Split layout: image left, text right */}
        <div className="relative -mt-16 md:-mt-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-start">
              {/* Left: Image overlapping the black band */}
              <div className="relative z-10 img-overlay">
                <img
                  src={HERO_LIVING}
                  alt="Luxury hardwood flooring in a British home"
                  className="w-full object-cover"
                  style={{ height: "520px" }}
                />
              </div>

              {/* Right: Text content */}
              <div className="flex flex-col justify-center pt-8 lg:pt-32 lg:pl-16 reveal-right">
                <h1 className="font-script text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] leading-tight mb-6">
                  We create unique flooring solutions
                </h1>
                <p className="font-body font-light text-sm text-gray-600 leading-relaxed mb-8 max-w-md">
                  Specialists in custom hardwood floors, designed to perfectly reflect your style and vision. Monarch has quickly earned a reputation as one of the leading wood flooring companies in the UK.
                </p>
                <div>
                  <Link href="/contact" className="btn-monarch">
                    <span>Get in touch</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      {/* Matches original: black band + image left + dark feature box right */}
      <section className="bg-[#0a0a0a] mt-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
            {/* Left: Image */}
              <div className="img-overlay reveal-left">
              <img
                src={HERO_BEDROOM}
                alt="Herringbone hardwood floor with natural light"
                className="w-full object-cover"
                style={{ height: "480px" }}
              />
            </div>

            {/* Right: Dark feature box */}
            <div className="bg-[#111111] p-10 lg:p-16 reveal-right">
              <h2 className="font-script text-3xl md:text-4xl text-white mb-8">
                Here's why we stand out
              </h2>
              <ul className="space-y-4">
                {[
                  "Premium Quality Product",
                  "Expert Installation",
                  "Customised Flooring Options",
                  "Free Expert Consultation",
                  "Reliable &amp; Trusted",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#c8a97e] mt-1 text-lg leading-none">•</span>
                    <span
                      className="font-body font-light text-sm text-gray-300 tracking-wide"
                      dangerouslySetInnerHTML={{ __html: item }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DISCOVER SECTION ===== */}
      {/* Matches original: "Discover floors that feels like home" with two images */}
      <section className="bg-[#0a0a0a] py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-end">
            {/* Left: Text + two images */}
            <div className="reveal">
              <h2 className="font-body font-light text-2xl md:text-3xl text-white tracking-wide mb-2">
                Discover floors that
              </h2>
              <h3 className="font-script text-4xl md:text-5xl text-white mb-8">
                feels like home
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="img-overlay">
                  <img
                    src={CHEVRON_CLOSE}
                    alt="Chevron hardwood floor detail"
                    className="w-full object-cover"
                    style={{ height: "260px" }}
                  />
                </div>
                <div className="img-overlay">
                  <img
                    src={GALLERY_1}
                    alt="Premium hardwood flooring installation"
                    className="w-full object-cover"
                    style={{ height: "260px" }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Large image */}
            <div className="hidden lg:block img-overlay reveal-right">
              <img
                src={HERO_BEDROOM}
                alt="Elegant bedroom with herringbone oak floor"
                className="w-full object-cover"
                style={{ height: "500px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS TEASER ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-14 reveal">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-3">
              Our Collections
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a]">
              Flooring Patterns
            </h2>
            <div className="monarch-divider mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              {
                title: "Straight Plank",
                desc: "Classic wide-plank European oak in a timeless straight lay pattern. Perfect for any room.",
                img: GALLERY_2,
                href: "/products",
              },
              {
                title: "Chevron Pattern",
                desc: "The iconic V-shaped chevron pattern — a hallmark of luxury British interiors.",
                img: HERO_LIVING,
                href: "/products",
              },
              {
                title: "Herringbone",
                desc: "The sophisticated herringbone — a timeless choice for elegant homes and commercial spaces.",
                img: HERO_HALLWAY,
                href: "/products",
              },
            ].map((product, i) => (
              <Link
                key={i}
                href={product.href}
                className="group block relative overflow-hidden"
                style={{ height: "420px" }}
              >
                <img
                  src={product.img}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-light text-white mb-2">
                    {product.title}
                  </h3>
                  <p className="font-body font-light text-xs text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {product.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 reveal">
            <Link href="/products" className="btn-monarch">
              <span>View All Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== GALLERY PREVIEW ===== */}
      <section className="py-20 bg-[#f8f8f8]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-12">
            <div className="reveal">
              <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-3">
                Our Work
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a]">
                Recent Projects
              </h2>
              <div className="monarch-divider mt-4" />
            </div>
            <Link
              href="/gallery"
              className="hidden md:block font-body font-light text-xs tracking-widest uppercase text-[#0a0a0a] border-b border-[#0a0a0a] pb-0.5 hover:opacity-60 transition-opacity reveal"
            >
              View Gallery
            </Link>
          </div>

          {/* Gallery grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {[
              { img: GALLERY_3, tall: true },
              { img: GALLERY_5, tall: false },
              { img: GALLERY_7, tall: false },
              { img: GALLERY_8, tall: false },
              { img: GALLERY_2, tall: false },
              { img: CHEVRON_CLOSE, tall: false },
            ].map((item, i) => (
              <div
                key={i}
                className={`img-overlay reveal ${i === 0 ? "row-span-2" : ""}`}
              >
                <img
                  src={item.img}
                  alt={`Monarch flooring project ${i + 1}`}
                  className="w-full h-full object-cover"
                  style={{ height: i === 0 ? "100%" : "220px", minHeight: i === 0 ? "440px" : "220px" }}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden reveal">
            <Link href="/gallery" className="btn-monarch">
              <span>View Gallery</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-14 reveal">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-3">
              Client Reviews
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a]">
              What Our Clients Say
            </h2>
            <div className="monarch-divider mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="border border-gray-100 p-8 reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="text-[#c8a97e] text-sm">★</span>
                  ))}
                </div>
                <p className="font-body font-light text-sm text-gray-600 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <p className="font-body font-medium text-xs tracking-widest uppercase text-[#0a0a0a]">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section
        className="relative py-28 overflow-hidden"
        style={{
          backgroundImage: `url(${DARK_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center reveal">
          <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
            Free Consultation
          </p>
          <h2 className="font-script text-4xl md:text-6xl text-white mb-6">
            Ready to transform your space?
          </h2>
          <p className="font-body font-light text-sm text-gray-300 max-w-lg mx-auto mb-10">
            Book a free consultation with our expert team. We'll visit your home, discuss your vision, and provide a detailed quote — all at no cost.
          </p>
          <Link href="/contact" className="btn-monarch border-white bg-transparent text-white hover:text-[#0a0a0a]">
            <span>Book Free Consultation</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
