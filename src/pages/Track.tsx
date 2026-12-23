import { useState } from "react";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import { useDatabase } from "../lib/store";
import { whatsappLink } from "../utils/order";
import { supabase } from "../lib/supabase";
export default function Track() {
  const { db } = useDatabase();
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setStatus("");
    if (!supabase) return;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(reference.trim())) {
      setStatus("Enter a valid inquiry reference.");
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("track_inquiry", { reference: reference.trim() });
      if (error) throw error;
      setStatus(
        data ? `Status: ${data}` : "No inquiry found. Check your reference or contact the studio.",
      );
    } catch {
      setStatus("Unable to check status right now. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen">
      <GlobalNavbar />
      <main className="max-w-xl mx-auto px-6 pt-32 pb-24 space-y-6">
        <h1 className="font-serif text-4xl text-[color:var(--rose-deep)]">Track your inquiry</h1>
        <p className="text-sm">
          Enter the reference shown after submitting your inquiry. Only the current status is
          displayed.
        </p>
        <form onSubmit={lookup} className="space-y-4">
          <label className="block text-sm">
            Inquiry reference
            <input
              required
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="block w-full border border-[color:var(--border)] bg-white rounded-lg px-3 py-3 mt-2"
              placeholder="Your inquiry reference"
            />
          </label>
          <button
            disabled={!supabase || busy}
            className="btn-primary disabled:opacity-50"
            type="submit"
          >
            {busy ? "Checking…" : "Check status"}
          </button>
        </form>
        {status && (
          <p role="status" className="p-3 border rounded">
            {status}
          </p>
        )}
        {!supabase && (
          <p className="text-sm">
            Online tracking isn't connected yet. Contact the studio with your reference.
          </p>
        )}
        <a
          className="underline text-sm"
          href={whatsappLink(
            db.settings.whatsappNumber,
            `Hello, please help me check my inquiry${reference ? `: ${reference}` : ""}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ask the studio on WhatsApp
        </a>
      </main>
      <GlobalFooter />
    </div>
  );
}
