import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import WhatWeDo from "@/components/WhatWeDo";
import SelectedWork from "@/components/SelectedWork";
import ProblemWeSolve from "@/components/ProblemWeSolve";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <WhoWeAre />
      <WhatWeDo />
      <SelectedWork />
      <ProblemWeSolve />
      <Inquiry />
      <Footer />
    </main>
  );
}
