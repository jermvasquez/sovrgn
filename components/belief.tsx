import { belief, footerTagline } from "@/lib/copy";
import { Cross } from "@/components/cross";

const stackFade = [0.12, 0.18, 0.26, 0.38, 0.55, 1] as const;

export function Belief() {
  return (
    <section className="story" id="belief" aria-labelledby="belief-title">
      <div className="shell">
        <ol className="belief-list">
          {belief.map((line, index) => (
            <li key={line} className="reveal">
              <p className="mono">{String(index + 1).padStart(2, "0")}</p>
              {index === 0 ? (
                <h2 id="belief-title" className="belief-line">
                  {line}
                </h2>
              ) : (
                <p className="belief-line">{line}</p>
              )}
            </li>
          ))}
        </ol>
        <div className="stack" aria-hidden="true">
          {stackFade.map((opacity) => (
            <p key={opacity} style={{ opacity }}>
              {footerTagline}
            </p>
          ))}
        </div>
        <Cross />
      </div>
    </section>
  );
}
