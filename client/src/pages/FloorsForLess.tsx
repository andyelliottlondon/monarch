/*
 * MONARCH UK — Floors For Less Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "wouter";

const GALLERY_2 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery2_7b93f17b.jpg";
const GALLERY_5 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery5_f5074edd.jpg";
const GALLERY_8 = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/gallery8_3dbf8ae0.jpg";
const ORIG_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/chevron_floor_8b0af114.jpg";

const deals = [
  {
    title: "Straight Plank — Natural Oak",
    originalPrice: "£89",
    salePrice: "£59",
    unit: "per m²",
    img: GALLERY_2,
    badge: "SAVE 34%",
    desc: "European Oak ABC grade, 14/3mm x 120mm x 1200mm. Ready to ship.",
  },
  {
    title: "Chevron Pattern — Brushed Oak",
    originalPrice: "£110",
    salePrice: "£75",
    unit: "per m²",
    img: GALLERY_5,
    badge: "LIMITED STOCK",
    desc: "European Oak ABC grade, 14/3mm x 90mm x 630mm. Brushed and oiled finish.",
  },
  {
    title: "Herringbone — Smoked Oak",
    originalPrice: "£125",
    salePrice: "£85",
    unit: "per m²",
    img: GALLERY_8,
    badge: "CLEARANCE",
    desc: "European Oak ABC grade, 14/3mm x 90mm x 540mm. Smoked and lacquered finish.",
  },
  {
    title: "Wide Plank — Rustic Oak",
    originalPrice: "£95",
    salePrice: "£65",
    unit: "per m²",
    img: ORIG_LIVING,
    badge: "SAVE 32%",
    desc: "European Oak CD grade, 14/3mm x 180mm x 1800mm. Natural oil finish.",
  },
];

export default function FloorsForLess() {
  useScrollReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-[#0a0a0a] py-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Special Offers
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              Floors For Less
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl reveal">
            <p className="font-body font-light text-sm text-gray-600 leading-relaxed">
              Premium European oak hardwood flooring at exceptional prices. Our clearance and special offer lines allow you to achieve the Monarch look without compromising on quality. All products carry our full installation guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="pb-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {deals.map((deal, i) => (
              <div key={i} className="border border-gray-100 reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="relative img-overlay">
                  <img
                    src={deal.img}
                    alt={deal.title}
                    className="w-full object-cover"
                    style={{ height: "280px" }}
                  />
                  <div className="absolute top-4 left-4 bg-[#0a0a0a] text-white font-body font-light text-xs tracking-widest uppercase px-3 py-1.5">
                    {deal.badge}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-light text-[#0a0a0a] mb-2">
                    {deal.title}
                  </h3>
                  <p className="font-body font-light text-xs text-gray-500 leading-relaxed mb-4">
                    {deal.desc}
                  </p>
                  <div className="flex items-end gap-3 mb-6">
                    <span className="font-display text-3xl font-light text-[#0a0a0a]">
                      {deal.salePrice}
                    </span>
                    <span className="font-body font-light text-sm text-gray-400 line-through">
                      {deal.originalPrice}
                    </span>
                    <span className="font-body font-light text-xs text-gray-400">
                      {deal.unit}
                    </span>
                  </div>
                  <Link href="/contact" className="btn-monarch">
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-[#f8f8f8]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center reveal">
          <p className="font-body font-light text-sm text-gray-500 max-w-xl mx-auto">
            All prices are exclusive of VAT. Delivery charges may apply. Stock is limited — contact us to confirm availability before ordering.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
