import { footerTagline } from "@/lib/copy";
import { Cross } from "@/components/cross";
import { WaitlistForm } from "@/components/waitlist-form";

export function Closing() {
  return (
    <section className="closing" id="close" aria-labelledby="close-title">
      <div className="shell closing-inner">
        <h2 id="close-title">{footerTagline}</h2>
        <WaitlistForm instance="close" />
        <Cross />
      </div>
    </section>
  );
}
