import { Link } from "react-router-dom";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import { useDatabase } from "../lib/store";
export default function Policies({ kind }: { kind: "privacy" | "terms" }) {
  const {
    db: { settings },
  } = useDatabase();
  return (
    <div className="min-h-screen">
      <GlobalNavbar />
      <main className="max-w-3xl mx-auto px-6 pt-32 pb-20 space-y-5 text-left leading-relaxed">
        <Link className="text-xs underline" to="/store">
          Back to store
        </Link>
        <h1 className="font-serif text-4xl text-[color:var(--rose-deep)]">
          {kind === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
        </h1>
        {kind === "privacy" ? (
          <>
            <h2 className="text-xl font-serif">Information we collect</h2>
            <p>
              Order requests may include your name, phone, email, shipping address, PIN code,
              customization choices and optional reference photos. Your bag stores only product
              identifiers and quantities in your browser.
            </p>
            <h2 className="text-xl font-serif">How information is used</h2>
            <p>
              The information is used to coordinate and fulfill your inquiry. Where the online
              ordering system is connected, requests are stored in the studio database and only
              authorized studio staff can view them. If you continue to WhatsApp, you choose to
              share your message with the studio via WhatsApp.
            </p>
            <h2 className="text-xl font-serif">Your choices</h2>
            <p>
              Reference photos are optional. Do not submit sensitive images. To request information,
              corrections or deletion, contact{" "}
              <a className="underline" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <p>
              Submitting an inquiry does not confirm an order or payment. Costs, availability,
              shipping and delivery dates are confirmed by the studio before production.
            </p>
            <h2 className="text-xl font-serif">Handcrafted variations</h2>
            <p>
              Each arrangement is handmade, so minor differences from reference and catalog photos
              may occur.
            </p>
            <h2 className="text-xl font-serif">Payments and changes</h2>
            <p>
              The studio coordinates upfront payment; cash on delivery is not currently offered.
              Discuss cancellation and modification requests with the studio before production
              begins.
            </p>
            <h2 className="text-xl font-serif">Delivery concerns</h2>
            <p>
              If an order arrives damaged, please contact the studio with photos of the packaging
              and item within 24 hours of delivery so it can review your request.
            </p>
            <p>
              Questions?{" "}
              <a className="underline" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
              .
            </p>
          </>
        )}
      </main>
      <GlobalFooter />
    </div>
  );
}
