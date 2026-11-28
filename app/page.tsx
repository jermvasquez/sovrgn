import { Belief } from "@/components/belief";
import { Closing } from "@/components/closing";
import { DropTeaser } from "@/components/drop-teaser";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";

export default function HomePage() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <DropTeaser />
        <Belief />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
