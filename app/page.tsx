import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Why from "@/components/Why";
import Events from "@/components/Events";
import Pricing from "@/components/Pricing";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import TrackSection from "@/components/TrackSection";
import Leaderboard from "@/components/Leaderboard";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
       <Why />
      <TrackSection />
      <Pricing />
      <Leaderboard />
      <Location />
      <Footer />
    </main>
  );
}
