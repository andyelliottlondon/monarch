/*
 * MONARCH UK — About Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "wouter";

const HERO_HALLWAY = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_hallway-Uh96DxN5tFpSZijFqyceUD.webp";
const HERO_LIVING = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443728947/3g4sL2VsqbSfudg2nf5qtj/hero_living_room-nF7QpZ3QF9bb3JbdGyEkNr.webp";

export default function About() {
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
              Our Story
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              About Monarch
            </h1>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <div className="img-overlay">
                <img
                  src={HERO_HALLWAY}
                  alt="Grand British hallway with oak flooring"
                  className="w-full object-cover"
                  style={{ height: "600px" }}
                />
              </div>
            </div>
            <div className="reveal-right">
              <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
                Who We Are
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a] mb-6">
                Crafting Exceptional Floors Since 2015
              </h2>
              <div className="monarch-divider mb-8" />
              <div className="space-y-4 font-body font-light text-sm text-gray-600 leading-relaxed">
                <p>
                  Monarch Hardwood Floors & Decks UK was founded with a singular vision: to bring the finest European oak hardwood flooring to British homes and commercial spaces. We believe that the floor beneath your feet is the foundation of every beautiful interior.
                </p>
                <p>
                  Our team of master craftsmen brings decades of combined experience to every project. From intimate residential renovations to large-scale commercial installations, we approach each commission with the same meticulous attention to detail and commitment to excellence.
                </p>
                <p>
                  We source only the finest European oak, selecting boards for their grain, colour consistency, and structural integrity. Every floor we install is a testament to our belief that quality materials, expertly installed, create spaces that endure for generations.
                </p>
              </div>
              <div className="mt-10">
                <Link href="/contact" className="btn-monarch">
                  <span>Work With Us</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 reveal">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Our Values
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-800">
            {[
              {
                num: "01",
                title: "Craftsmanship",
                desc: "Every board is laid with precision. We take pride in the quality of our work and the longevity of every floor we install.",
              },
              {
                num: "02",
                title: "Integrity",
                desc: "We are transparent in our pricing, honest in our timelines, and committed to delivering exactly what we promise.",
              },
              {
                num: "03",
                title: "Innovation",
                desc: "We stay at the forefront of flooring technology and design trends, offering our clients the very best that the industry has to offer.",
              },
            ].map((v, i) => (
              <div key={i} className="bg-[#0a0a0a] p-10 reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                <span className="font-display text-5xl font-light text-gray-700 block mb-6">{v.num}</span>
                <h3 className="font-display text-2xl font-light text-white mb-4">{v.title}</h3>
                <p className="font-body font-light text-sm text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="reveal">
            <img
              src={HERO_LIVING}
              alt="Beautiful living room with Monarch hardwood flooring"
              className="w-full object-cover"
              style={{ height: "500px" }}
            />
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "500+", label: "Projects Completed" },
              { num: "10+", label: "Years Experience" },
              { num: "98%", label: "Client Satisfaction" },
              { num: "50+", label: "Expert Craftsmen" },
            ].map((stat, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a] block">{stat.num}</span>
                <span className="font-body font-light text-xs tracking-widest uppercase text-gray-400 mt-2 block">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
