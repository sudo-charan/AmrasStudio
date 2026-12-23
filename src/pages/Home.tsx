import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import Hero from "../components/sections/home/Hero";
import Highlights from "../components/sections/home/Highlights";
import HomeCollections from "../components/sections/home/HomeCollections";
import Testimonials from "../components/sections/home/Testimonials";
import InstagramSection from "../components/sections/home/InstagramSection";

export default function Home() {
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
      <GlobalFooter />
    </div>
  );
}
