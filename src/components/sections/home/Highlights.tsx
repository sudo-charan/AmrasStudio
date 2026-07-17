import {
  Sparkles,
  HandHeart,
  PencilRuler,
  Flower2,
  Truck,
  ShieldCheck,
  Package,
  Heart,
} from "lucide-react";
import SectionHeading from "../../ui/SectionHeading";

const WHY = [
  { icon: Sparkles, t: "Premium Imported Materials" },
  { icon: HandHeart, t: "100% Handcrafted Stems" },
  { icon: PencilRuler, t: "Custom Reference Recreations" },
  { icon: Flower2, t: "Everlasting Keepsake Varieties" },
  { icon: Truck, t: "Delivery Across India Capabilities" },
  { icon: ShieldCheck, t: "Obsessive Artistic Detailing" },
  { icon: Package, t: "Elegant Custom Wrapping & Boxes" },
  { icon: Heart, t: "Lovingly Twined in Margao, Goa" },
];

export default function Highlights() {
  return (
    <section className="py-28 md:py-40 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Why Amra's"
          title={
            <>
              Little things, done{" "}
              <em className="italic text-[color:var(--rose-deep)]">beautifully</em>
            </>
          }
          align="center"
        />
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {WHY.map((w) => (
            <div
              key={w.t}
              className="group flex flex-col items-start gap-4 border border-[color:var(--border)] bg-[color:var(--ivory)] p-7 card-lift rounded-lg text-left"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--beige)] text-[color:var(--rose-deep)] transition-colors duration-500 group-hover:bg-[color:var(--rose-deep)] group-hover:text-white">
                <w.icon className="h-5 w-5" />
              </div>
              <p className="font-serif text-lg leading-snug text-[color:var(--foreground)]">
                {w.t}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
