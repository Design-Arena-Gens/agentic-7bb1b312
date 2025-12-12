import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Programs } from "@/components/programs";
import { CampusLife } from "@/components/campus-life";
import { Admissions } from "@/components/admissions";
import { Testimonials } from "@/components/testimonials";
import { Visit } from "@/components/visit";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <Header />
      <main className="relative z-10">
        <Hero />
        <Programs />
        <CampusLife />
        <Admissions />
        <Testimonials />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
