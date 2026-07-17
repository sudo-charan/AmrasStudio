import { useEffect, useState } from "react";
import { StoreSettings as SettingsType } from "../../../types";

interface StoreSettingsProps {
  settings: SettingsType;
  updateSettings: (s: SettingsType) => void;
}

export default function StoreSettings({ settings, updateSettings }: StoreSettingsProps) {
  const [settingsForm, setSettingsForm] = useState({
    whatsappNumber: "",
    email: "",
    address: "",
    targetAudience: "",
    instagram: "",
    youtube: "",
  });

  useEffect(() => {
    if (settings) {
      setSettingsForm({
        whatsappNumber: settings.whatsappNumber,
        email: settings.email,
        address: settings.address,
        targetAudience: settings.targetAudience || "Men & Women",
        instagram: settings.instagram || "",
        youtube: settings.youtube || "",
      });
    }
  }, [settings]);

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    alert("Store settings updated successfully!");
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl text-[color:var(--foreground)] text-left">
        Studio Global Configurations
      </h2>

      <form
        onSubmit={handleSettingsSubmit}
        className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-4 max-w-xl text-left"
      >
        <div className="space-y-3">
          <div>
            <label className="label-eyebrow text-[9px] block mb-1">
              WhatsApp Target Contact Number *
            </label>
            <input
              type="text"
              required
              value={settingsForm.whatsappNumber}
              onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
              placeholder="+91 99999 99999"
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] font-mono text-left"
            />
            <p className="text-[10px] text-[color:var(--muted-foreground)] mt-1">
              This number receives the formatted customer inquiry redirects.
            </p>
          </div>
          <div>
            <label className="label-eyebrow text-[9px] block mb-1">Owner Email Destination *</label>
            <input
              type="email"
              required
              value={settingsForm.email}
              onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
            />
          </div>
          <div>
            <label className="label-eyebrow text-[9px] block mb-1">Studio Address Layout *</label>
            <input
              type="text"
              required
              value={settingsForm.address}
              onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
            />
          </div>
          <div>
            <label className="label-eyebrow text-[9px] block mb-1">
              Target Audience Variable *
            </label>
            <input
              type="text"
              required
              value={settingsForm.targetAudience}
              onChange={(e) => setSettingsForm({ ...settingsForm, targetAudience: e.target.value })}
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Instagram handle</label>
              <input
                type="text"
                value={settingsForm.instagram}
                onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">YouTube channel</label>
              <input
                type="text"
                value={settingsForm.youtube}
                onChange={(e) => setSettingsForm({ ...settingsForm, youtube: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[color:var(--border)] flex justify-end">
          <button
            type="submit"
            className="btn-primary py-2 px-6 text-xs font-semibold cursor-pointer border-0"
          >
            Save Modifications
          </button>
        </div>
      </form>
    </div>
  );
}
