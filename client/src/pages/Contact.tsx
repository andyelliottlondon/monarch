/*
 * MONARCH UK — Contact Page
 * Design: Monochrome Luxury Editorial
 */

import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  useScrollReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-[#0a0a0a] py-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
              Reach Out
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white">
              Contact Us
            </h1>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact Info */}
            <div className="reveal-left">
              <p className="font-body font-light tracking-[0.3em] uppercase text-xs text-gray-400 mb-4">
                Get In Touch
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#0a0a0a] mb-4">
                Let's discuss your project
              </h2>
              <div className="monarch-divider mb-8" />
              <p className="font-body font-light text-sm text-gray-600 leading-relaxed mb-10">
                Whether you're planning a residential renovation or a large commercial project, our team is ready to help. Book a free consultation and we'll visit your space, discuss your vision, and provide a detailed quote.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+44 (0) 1234 567 890",
                    href: "tel:+441234567890",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "info@monarchfloorsuk.co.uk",
                    href: "mailto:info@monarchfloorsuk.co.uk",
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Serving all of the United Kingdom",
                    href: "#",
                  },
                  {
                    icon: Clock,
                    label: "Hours",
                    value: "Mon – Fri: 8am – 6pm · Sat: 9am – 4pm",
                    href: "#",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-[#0a0a0a]" />
                    </div>
                    <div>
                      <p className="font-body font-light text-xs tracking-widest uppercase text-gray-400 mb-1">
                        {label}
                      </p>
                      <a
                        href={href}
                        className="font-body font-light text-sm text-[#0a0a0a] hover:opacity-60 transition-opacity"
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="reveal-right">
              {submitted ? (
                <div className="border border-gray-100 p-12 text-center">
                  <div className="w-12 h-12 border border-[#c8a97e] flex items-center justify-center mx-auto mb-6">
                    <span className="text-[#c8a97e] text-xl">✓</span>
                  </div>
                  <h3 className="font-display text-3xl font-light text-[#0a0a0a] mb-4">
                    Thank You
                  </h3>
                  <p className="font-body font-light text-sm text-gray-600 leading-relaxed">
                    We've received your enquiry and will be in touch within 24 hours to arrange your free consultation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-body font-light text-xs tracking-widest uppercase text-gray-400 block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 font-body font-light text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="font-body font-light text-xs tracking-widest uppercase text-gray-400 block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 font-body font-light text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                        placeholder="your@email.co.uk"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-body font-light text-xs tracking-widest uppercase text-gray-400 block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 font-body font-light text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                        placeholder="+44 7700 000000"
                      />
                    </div>
                    <div>
                      <label className="font-body font-light text-xs tracking-widest uppercase text-gray-400 block mb-2">
                        Service Required
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 font-body font-light text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors bg-transparent"
                      >
                        <option value="">Select a service</option>
                        <option value="supply-install">Supply & Installation</option>
                        <option value="supply-only">Supply Only</option>
                        <option value="sanding">Sanding & Refinishing</option>
                        <option value="consultation">Free Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="font-body font-light text-xs tracking-widest uppercase text-gray-400 block mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 font-body font-light text-sm text-[#0a0a0a] focus:outline-none focus:border-[#0a0a0a] transition-colors bg-transparent resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button type="submit" className="btn-monarch w-full">
                    <span>Send Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
