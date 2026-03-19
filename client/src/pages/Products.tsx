/*
 * MONARCH UK — Products Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "wouter";

const HERO_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_living_room-nF7QpZ3QF9bb3JbdGyEkNr.webp";
const HERO_BEDROOM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_bedroom-ExdpRbi4exofVPm7ZDRKif.webp";
const HERO_HALLWAY = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_hallway-Uh96DxN5tFpSZijFqyceUD.webp";
const CHEVRON_CLOSE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_closeup-TXtkn3yKfFaK86AdyTvvx2.webp";
const GALLERY_2 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery2_7b93f17b.jpg";

const specs = {
  description: "European Oak Hardwood Flooring",
  grade: "ABC – fewer knots with minimal colour and grain variation",
  dimensions: "14/3mm x 90mm x 630mm",
  packaging: "16 pcs per box",
  coverage: "2.888 sqm",
  construction: "Engineered 3-layer, Tongue and Groove",
};

const products = [
  {
    id: "straight-plank",
    title: "Straight Plank",
    subtitle: "Timeless & Versatile",
    desc: "The classic wide-plank straight lay is the most versatile of all flooring patterns. Its clean lines complement both contemporary and traditional British interiors, creating a sense of space and light.",
    images: [GALLERY_2, HERO_LIVING, HERO_HALLWAY],
    specs,
  },
  {
    id: "chevron",
    title: "Chevron Pattern",
    subtitle: "Elegant & Dynamic",
    desc: "The chevron pattern creates a striking V-shape that draws the eye along the length of a room. A hallmark of luxury British interiors, it adds movement and sophistication to any space.",
    images: [HERO_LIVING, CHEVRON_CLOSE, HERO_BEDROOM],
    specs,
  },
  {
    id: "herringbone",
    title: "Herringbone",
    subtitle: "Classic & Refined",
    desc: "The herringbone pattern is one of the most enduring designs in hardwood flooring. Its interlocking rectangular blocks create a rich, textured surface that is both visually stunning and structurally strong.",
    images: [HERO_BEDROOM, HERO_HALLWAY, GALLERY_2],
    specs,
  },
  {
    id: "bespoke",
    title: "Bespoke Collection",
    subtitle: "Uniquely Yours",
    desc: "For clients who demand the extraordinary, our Bespoke Collection offers fully customised flooring solutions. From unique stains and finishes to custom dimensions and patterns, we create floors that are truly one of a kind.",
    images: [HERO_HALLWAY, HERO_LIVING, CHEVRON_CLOSE],
    specs: { ...specs, dimensions: "Custom", packaging: "Custom", coverage: "Custom" },
  },
];

export default function Products() {
  useScrollReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-[#0a0a0a] py-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Our Range
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              Products
            </h1>
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-0 border-b border-gray-200 mb-16">
            {products.map((p, i) => (
              <button
                key={p.id}
                onClick={() => { setActiveProduct(i); setActiveImage(0); }}
                className={`font-body font-light text-xs tracking-widest uppercase px-6 py-4 border-b-2 transition-all ${
                  activeProduct === i
                    ? "border-[#0a0a0a] text-[#0a0a0a]"
                    : "border-transparent text-gray-400 hover:text-[#0a0a0a]"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Product Detail */}
          {products.map((product, i) => (
            <div
              key={product.id}
              className={`${activeProduct === i ? "block" : "hidden"}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Images */}
                <div>
                  <div className="img-overlay mb-3">
                    <img
                      src={product.images[activeImage]}
                      alt={product.title}
                      className="w-full object-cover"
                      style={{ height: "480px" }}
                    />
                  </div>
                  <div className="flex gap-2">
                    {product.images.map((img, j) => (
                      <button
                        key={j}
                        onClick={() => setActiveImage(j)}
                        className={`flex-1 overflow-hidden border-2 transition-all ${
                          activeImage === j ? "border-[#0a0a0a]" : "border-transparent"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.title} view ${j + 1}`}
                          className="w-full object-cover"
                          style={{ height: "80px" }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div>
                  <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-2">
                    {product.subtitle}
                  </p>
                  <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a] mb-4">
                    {product.title}
                  </h2>
                  <div className="monarch-divider mb-6" />
                  <p className="font-body font-light text-sm text-gray-600 leading-relaxed mb-8">
                    {product.desc}
                  </p>

                  {/* Specs */}
                  <div className="border border-gray-100 p-6 mb-8">
                    <h3 className="font-body font-light tracking-[0.2em] uppercase text-xs text-gray-400 mb-4">
                      Specifications
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-start border-b border-gray-50 pb-2">
                          <span className="font-body font-light text-xs text-gray-400 capitalize">
                            {key.replace(/([A-Z])/g, " $1")}
                          </span>
                          <span className="font-body font-light text-xs text-[#0a0a0a] text-right max-w-[60%]">
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link href="/contact" className="btn-monarch">
                    <span>Request a Quote</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
