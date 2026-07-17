import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { X, Plus, Minus, MessageCircle, Mail, MapPin, Send } from "lucide-react";

import { useDatabase } from "../lib/store";
import faqCss from "../styles/faq.css?url";
import { GlobalNavbar, GlobalFooter } from "./index";

export const Route = createFileRoute("/faq")({
  head: () => ({
    title: "FAQ & Contact — Amra's Studio Support",
    meta: [
      {
        name: "description",
        content:
          "Got questions? Read our responses regarding customizations, shipping timelines across India, unboxing rules, and contact details.",
      },
    ],
    links: [{ rel: "stylesheet", href: faqCss }],
  }),
  component: FAQPage,
});

const FAQS_COPY = [
  {
    q: "Are these real flowers?",
    a: "No. Our flowers are handcrafted using premium pipe cleaners and other decorative materials.",
  },
  {
    q: "How long do the flowers last?",
    a: "With proper care, they can last for years and serve as a long-lasting keepsake.",
  },
  {
    q: "Can I customize my order?",
    a: "Yes. Colors, flower types, bouquet sizes, themes, lights, pearls, and notes can all be customized.",
  },
  {
    q: "Do you recreate reference photos?",
    a: "Yes. You may share a reference image, and we will create our own handcrafted interpretation of the design in our unique artistic style.",
  },
  {
    q: "Are the flowers waterproof?",
    a: "No. Please keep them away from water and excessive moisture.",
  },
  {
    q: "What are the creation and transit timelines?",
    a: "Production requires 2 - 4 days depending on composition complexity. Post-dispatch delivery across India takes up to 1 week.",
  },
  {
    q: "Is Cash on Delivery (COD) available?",
    a: "No. We currently do not offer Cash on Delivery; full pre-payment is standard.",
  },
];

function FAQPage() {
  const { db } = useDatabase();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  // Form State
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: "",
    flower: "",
    budget: "",
    message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    const text = `🌸 *Amra's Studio Contact Request* 🌸
Hello Ayesha, I would like to enquire about a floral bouquet!

*Details:*
• Name: ${form.name}
• Phone: ${form.phone}
• Email: ${form.email || "N/A"}
• Occasion: ${form.occasion || "General Inquiry"}
• Flower Choice: ${form.flower || "Not Specified"}
• Budget Range: ₹${form.budget || "Not Specified"}
• Message: ${form.message || "None"}

Thank you!`;

    const cleanPhone = db.settings.whatsappNumber.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />

      <main className="pt-28 pb-20 fade-in-page">
        <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-20">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="label-eyebrow">Queries & Submissions</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              Got questions about our everlasting pipe cleaner collections, unboxing damage checks,
              or customized timelines? Review our rules below.
            </p>
          </div>

          {/* FAQ Accordion Section */}
          <div className="max-w-3xl mx-auto bg-white border border-[color:var(--border)] p-6 md:p-8 rounded-2xl shadow-sm text-left">
            <div className="divide-y divide-[color:var(--border)]">
              {FAQS_COPY.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={idx} className="faq-accordion-item">
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="faq-accordion-trigger py-3"
                    >
                      <span className="font-serif text-lg md:text-xl font-medium text-[color:var(--foreground)]">
                        {item.q}
                      </span>
                      <span className="text-[color:var(--olive)]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <div
                      className={`faq-accordion-content ${isOpen ? "open text-sm text-[color:var(--muted-foreground)] leading-relaxed" : ""}`}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Operational Policy Cards */}
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto">
              <span className="label-eyebrow">Studio Policies</span>
              <h3 className="font-serif text-2xl mt-1">Ordering terms & conditions</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-xs md:text-sm">
              <div className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-2">
                <h4 className="font-serif text-lg font-bold text-[color:var(--rose-deep)]">
                  1. Fabrication & Refund limits
                </h4>
                <p className="text-[color:var(--muted-foreground)] leading-relaxed">
                  Artisanal physical fabrication commences strictly following payment clearing.
                  Cancellations or modification refunds cannot be granted once fabrication is
                  underway. Minor visual variances relative to reference photo templates naturally
                  manifest because items are completely hand-shaped.
                </p>
              </div>
              <div className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-2">
                <h4 className="font-serif text-lg font-bold text-[color:var(--rose-deep)]">
                  2. Transit Damage policies
                </h4>
                <p className="text-[color:var(--muted-foreground)] leading-relaxed">
                  Every order is securely wrapped to protect petals. In the rare case of transit
                  damage, it must be documented via comprehensive unboxing photos and videos within
                  24 hours of arrival to warrant return claims review. Evidence must show intact
                  delivery label parameters.
                </p>
              </div>
            </div>
          </div>

          {/* Contact and Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-[color:var(--border)] items-start">
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="label-eyebrow">Submit Request</span>
              <h2 className="font-serif text-3xl md:text-4xl">Have a custom query?</h2>
              <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
                Fill in the details below, and we will compile a quote request and launch WhatsApp
                to coordinate specifications.
              </p>
              <div className="space-y-4 text-xs md:text-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--olive)]/10 text-[color:var(--olive)]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span>WhatsApp Route · {db.settings.whatsappNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--olive)]/10 text-[color:var(--olive)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>{db.settings.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--olive)]/10 text-[color:var(--olive)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>{db.settings.address}</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="lg:col-span-7 bg-[color:var(--ivory)] border border-[color:var(--border)] p-6 md:p-10 rounded-2xl space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="contact-input-group">
                  <label htmlFor="name-input" className="label-eyebrow text-[9px] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="Name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="contact-input-field"
                  />
                </div>
                <div className="contact-input-group">
                  <label htmlFor="phone-input" className="label-eyebrow text-[9px] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone-input"
                    type="text"
                    placeholder="+91"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="contact-input-field"
                  />
                </div>
                <div className="contact-input-group">
                  <label htmlFor="email-input" className="label-eyebrow text-[9px] mb-1">
                    Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    placeholder="Optional"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="contact-input-field"
                  />
                </div>
                <div className="contact-input-group">
                  <label htmlFor="flower-input" className="label-eyebrow text-[9px] mb-1">
                    Flower Choice
                  </label>
                  <input
                    id="flower-input"
                    type="text"
                    placeholder="Roses, Lilies, mixed..."
                    value={form.flower}
                    onChange={(e) => setForm({ ...form, flower: e.target.value })}
                    className="contact-input-field"
                  />
                </div>
              </div>
              <div className="contact-input-group text-left">
                <label htmlFor="message-input" className="label-eyebrow text-[9px] mb-1">
                  Message Detail
                </label>
                <textarea
                  id="message-input"
                  rows={4}
                  placeholder="Describe your request..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="contact-textarea-field"
                />
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-[color:var(--muted-foreground)]">
                  Replies within 24 hours
                </span>
                <button type="submit" className="btn-primary py-2 px-6 text-xs">
                  {sent ? "Opening WhatsApp..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />
    </div>
  );
}
