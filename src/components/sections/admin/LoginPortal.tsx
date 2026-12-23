import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

interface LoginPortalProps {
  emailInput: string;
  setEmailInput: (s: string) => void;
  passwordInput: string;
  setPasswordInput: (s: string) => void;
  authError: string;
  disabled: boolean;
  handleLogin: (e: React.FormEvent) => void;
}

export default function LoginPortal({
  emailInput,
  setEmailInput,
  passwordInput,
  setPasswordInput,
  authError,
  disabled,
  handleLogin,
}: LoginPortalProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[color:var(--ivory)] px-6">
      <div className="max-w-sm w-full text-center bg-white border border-[color:var(--border)] p-8 rounded-2xl shadow-sm">
        <span className="label-eyebrow">Amra's Studio</span>
        <h1 className="mt-4 font-serif text-4xl text-[color:var(--foreground)]">Admin Portal</h1>
        <p className="mt-3 text-xs text-[color:var(--muted-foreground)] leading-relaxed">
          Enter registered studio credentials to access catalog variables and client submissions.
        </p>

        {authError && (
          <div
            role="alert"
            className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-left text-xs text-red-700 flex items-start gap-2"
          >
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
          <div>
            <label className="label-eyebrow block mb-1 text-[10px]">Owner Email Address *</label>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              autoComplete="username"
              placeholder="Owner email"
              className="w-full bg-transparent border-b border-[color:var(--olive)]/30 focus:border-[color:var(--olive)] py-2 text-xs outline-none text-left"
            />
          </div>
          <div>
            <label className="label-eyebrow block mb-1 text-[10px]">Access Password *</label>
            <input
              type="password"
              required
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full bg-transparent border-b border-[color:var(--olive)]/30 focus:border-[color:var(--olive)] py-2 text-xs outline-none text-left"
            />
          </div>
          <button
            type="submit"
            disabled={disabled}
            className="btn-primary disabled:opacity-50 w-full mt-6 text-xs py-2.5 cursor-pointer border-0"
          >
            Secure Sign in
          </button>
        </form>

        <div className="mt-6 border-t border-[color:var(--border)] pt-4">
          <Link
            to="/"
            className="text-xs tracking-widest uppercase text-[color:var(--olive)] hover:text-[color:var(--rose-deep)] transition-colors flex items-center justify-center gap-1.5"
          >
            <ArrowLeft className="h-3 w-3" /> Back to studio
          </Link>
        </div>
      </div>
    </div>
  );
}
