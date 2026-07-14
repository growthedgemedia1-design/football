import { createRoot } from "react-dom/client";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { PlanBuilder } from "@/components/builder/PlanBuilder";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <>
      <div className="noise-overlay" />
      <Nav />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <PlanBuilder />
      </main>
      <Footer />
    </>
  );
}

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<App />);
}
