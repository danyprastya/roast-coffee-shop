import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MenuSection from "@/components/sections/Menu";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import VisitUs from "@/components/sections/VisitUs";
import Footer from "@/components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <WhyUs />
        <Testimonials />
        <VisitUs />
      </main>
      <Footer />
    </div>
  );
}

export default App;
