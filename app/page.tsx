import Navbar from "./components/Navbar";
import SearchSection from "./components/SearchSection";
import FeaturedDestinations from "./components/FeaturedDestinations";
import PopularDestinations from "./components/PopularDestinations";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <SearchSection />
        <FeaturedDestinations />
        <PopularDestinations />
        <Footer />
      </main>
    </>
  );
}