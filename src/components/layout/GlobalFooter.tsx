import { Link } from "react-router-dom";
import { Instagram, Youtube, Mail, MapPin, MessageCircle } from "lucide-react";

const NAV = [
  { label: "HOME", to: "/" },
  { label: "STORE", to: "/store" },
  { label: "ABOUT", to: "/about" },
  { label: "FAQ", to: "/faq" },
];

interface GlobalFooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export default function GlobalFooter({ onOpenPrivacy, onOpenTerms }: GlobalFooterProps) {
  return (
    <footer className="bg-[color:var(--foreground)] text-[color:var(--ivory)] z-10 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl text-[color:var(--blush)]">Amra's</span>
              <span className="label-eyebrow !text-[color:var(--lime-soft)]">Studio</span>
            </div>
            <p className="mt-6 text-sm text-[color:var(--ivory)]/70 leading-relaxed max-w-sm">
              Handcrafted premium forever flowers, made slowly and lovingly in Margao, Goa. Bespoke
              commissions shipped all over India.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { i: Instagram, href: "https://instagram.com/amrasstudio.co" },
                { i: Youtube, href: "https://youtube.com/@amrasstudio" },
                { i: Mail, href: "mailto:amrasstudio.co@gmail.com" },
              ].map((s, k) => (
                <a
                  key={k}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--ivory)]/20 text-[color:var(--ivory)]/80 hover:bg-[color:var(--rose-deep)] hover:border-[color:var(--rose-deep)] hover:text-white transition-all"
                >
                  <s.i className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <h5 className="label-eyebrow !text-[color:var(--lime-soft)]">Explore</h5>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-[color:var(--ivory)]/75 hover:text-[color:var(--blush)] transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h5 className="label-eyebrow !text-[color:var(--lime-soft)]">Studio</h5>
            <ul className="mt-5 space-y-3 text-sm text-[color:var(--ivory)]/75">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" /> Margao, Goa, India,
                403707
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" />{" "}
                amrasstudio.co@gmail.com
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" /> All Over
                India Shipping
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6 border-t border-[color:var(--ivory)]/10 pt-8">
          <p className="text-xs text-[color:var(--ivory)]/50">
            © {new Date().getFullYear()} Amra's Studio. All rights reserved.{" "}
            <Link
              to="/hidden-admin-gateway"
              className="text-[color:var(--ivory)]/40 hover:text-[color:var(--ivory)] transition-colors font-bold"
              aria-hidden="true"
            >
              ·
            </Link>
          </p>
          <div className="flex gap-6 text-xs text-[color:var(--ivory)]/60">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[color:var(--blush)] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-[color:var(--blush)] cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
