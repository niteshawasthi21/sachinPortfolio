import Hero from "../components/Hero";
// import Navbar from "../components/Navbar";
import FeaturedWork from "../components/FeaturedWork";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Hero />
      <FeaturedWork />
      <Footer />
    </div>
  );
}