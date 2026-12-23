import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "HOME", to: "/" },
  { label: "STORE", to: "/store" },
  { label: "ABOUT", to: "/about" },
  { label: "FAQ", to: "/faq" },
];

export default function GlobalNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[color:var(--ivory)]/90 backdrop-blur-md shadow-[0_1px_0_rgba(94,102,35,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl tracking-tight text-[color:var(--rose-deep)]">
            Amra's
          </span>
          <span className="label-eyebrow !text-[color:var(--olive-soft)]">Studio</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `text-[12px] tracking-[0.2em] font-medium text-[color:var(--foreground)]/80 hover:text-[color:var(--rose-deep)] transition-colors pb-1 border-b-2 ${
                  isActive
                    ? "border-[color:var(--rose)] text-[color:var(--rose-deep)] font-semibold"
                    : "border-transparent"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/store?tab=customize" className="btn-primary py-2 px-6">
            Order Now
          </Link>
        </div>
        <button
          className="lg:hidden text-[color:var(--foreground)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[color:var(--ivory)] border-t border-[color:var(--border)]"
        >
          <div className="flex flex-col px-6 py-6 gap-4">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-xs tracking-widest py-1 text-[color:var(--foreground)]/80 hover:text-[color:var(--rose-deep)] ${
                    isActive ? "text-[color:var(--rose-deep)] font-semibold" : ""
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/store?tab=customize"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full text-center py-2.5"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
