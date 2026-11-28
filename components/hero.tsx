import { heroHeadline, heroSubhead } from "@/lib/copy";
import { WaitlistForm } from "@/components/waitlist-form";
import { Wordmark } from "@/components/wordmark";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Wordmark />
      <div className="hero-copy">
        <h1 id="hero-title" className="load load-2">
          {heroHeadline}
        </h1>
        <p className="subhead load load-3">{heroSubhead}</p>
        <div className="load load-4">
          <WaitlistForm instance="hero" />
        </div>
      </div>
    </section>
  );
}
