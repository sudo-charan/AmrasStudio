import { useState } from "react";
import { X } from "lucide-react";

import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import Hero from "../components/sections/home/Hero";
import Highlights from "../components/sections/home/Highlights";
import HomeCollections from "../components/sections/home/HomeCollections";
import Testimonials from "../components/sections/home/Testimonials";
import InstagramSection from "../components/sections/home/InstagramSection";

export default function Home() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />
      <main className="fade-in-page">
        <Hero />
        <Highlights />
        <HomeCollections />
        <Testimonials />
        <InstagramSection />
      </main>
      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      {/* --- PRIVACY POLICY MODAL --- */}
      {privacyOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">Privacy Policy</h3>
              <button
                onClick={() => setPrivacyOpen(false)}
                className="text-[color:var(--foreground)]/50 hover:text-black cursor-pointer border-0 bg-transparent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[color:var(--muted-foreground)] leading-relaxed text-left">
              <p>
                <strong>Effective Date:</strong> September 2025
              </p>
              <p>
                At Amra's Studio, we value the trust you place in us. This privacy policy outline
                summarizes the parameters under which customer data is gathered, handled, and
                processed.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                1. Information Gathered
              </h4>
              <p>
                To successfully fulfill order submissions and handle direct communications, we
                collect basic transactional parameters: Name, Phone / WhatsApp Number, Email
                Address, Shipping Address, and Pincode.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                2. Core Data Utilization
              </h4>
              <p>
                Data is utilized strictly to manage transactional pipelines: validating custom
                specifications, logging custom design files, and processing deliveries Pan-India.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                3. Data Sharing Constraints
              </h4>
              <p>
                Customer metrics and addresses are shared strictly with certified shipping and
                delivery carriers. Information is never distributed, leased, or sold to third-party
                institutions outside delivery logistics constraints.
              </p>
            </div>
            <div className="p-4 border-t border-[color:var(--border)] text-right">
              <button
                onClick={() => setPrivacyOpen(false)}
                className="btn-primary py-1.5 px-6 text-xs cursor-pointer border-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TERMS & CONDITIONS MODAL --- */}
      {termsOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
                Terms & Conditions
              </h3>
              <button
                onClick={() => setTermsOpen(false)}
                className="text-[color:var(--foreground)]/50 hover:text-black cursor-pointer border-0 bg-transparent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[color:var(--muted-foreground)] leading-relaxed text-left">
              <p>
                Please read the following guidelines that outline operations, design parameters, and
                refund logistics for Amra's Studio artisanal items.
              </p>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <strong>Artisanal Variances:</strong> Because our flowers are completely artisanal
                  and hand-shaped individually, minor visual variances relative to reference
                  inspiration imagery or catalogue preview images may naturally manifest.
                </li>
                <li>
                  <strong>Payment Clearing:</strong> Production pipelines commence strictly
                  following validated upfront payment clearings. We do not support Cash on Delivery
                  (COD) services.
                </li>
                <li>
                  <strong>Cancellation Limits:</strong> Cancellations or modification requests
                  cannot be granted or refunded once physical fabrication of the custom arrangement
                  is underway.
                </li>
                <li>
                  <strong>Transit Damage claims:</strong> Transit damage occurrences must be
                  documented via comprehensive unboxing photos and videos within 24 hours of arrival
                  to warrant return claims review. Evidence must show intact package label
                  parameters.
                </li>
              </ul>
            </div>
            <div className="p-4 border-t border-[color:var(--border)] text-right">
              <button
                onClick={() => setTermsOpen(false)}
                className="btn-primary py-1.5 px-6 text-xs cursor-pointer border-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
