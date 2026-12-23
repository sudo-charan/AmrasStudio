import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import RouteMetadata from "./components/layout/RouteMetadata";
import ErrorBoundary from "./components/ui/ErrorBoundary";
const Policies = lazy(() => import("./pages/Policies"));
const Track = lazy(() => import("./pages/Track"));
const Home = lazy(() => import("./pages/Home"));
const Store = lazy(() => import("./pages/Store"));
const About = lazy(() => import("./pages/About"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Admin = lazy(() => import("./pages/Admin"));

const PageLoader = () => (
  <div className="min-h-screen bg-[color:var(--ivory)] flex items-center justify-center">
    <div className="animate-pulse flex flex-col items-center gap-3">
      <div className="font-serif text-3xl text-[color:var(--rose-deep)] tracking-tight">Amra's</div>
      <div className="label-eyebrow !text-[color:var(--olive-soft)]">Studio</div>
    </div>
  </div>
);

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <RouteMetadata />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<Policies kind="privacy" />} />
            <Route path="/terms" element={<Policies kind="terms" />} />
            <Route path="/track" element={<Track />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/hidden-admin-gateway" element={<Navigate replace to="/admin" />} />
            <Route path="*" element={<NotFoundComponent />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--ivory)] px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-[color:var(--rose-deep)]">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-[color:var(--foreground)]">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[color:var(--olive-soft)] px-6 py-2.5 text-xs font-semibold text-white tracking-widest uppercase hover:bg-[color:var(--rose-deep)] transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
