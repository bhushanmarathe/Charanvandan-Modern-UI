import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Campaigns from "@/components/campaigns";
import Impact from "@/components/impact";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Campaigns />
      <Impact />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
