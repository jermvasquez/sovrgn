import { dropBody, dropKicker, dropTitle, placeholders } from "@/lib/copy";

export function DropTeaser() {
  return (
    <section className="drop reveal" id="drop" aria-labelledby="drop-title">
      <div className="shell">
        <p className="mono">{dropKicker}</p>
        <h2 id="drop-title">{dropTitle}</h2>
        <p className="lede">{dropBody}</p>
        <ul className="plates" aria-label="Drop 001 photo placeholders">
          {placeholders.photos.map((label, index) => (
            <li key={label}>
              <p className="mono">
                {String(index + 1).padStart(2, "0")} / 04
              </p>
              <p className="plate-note">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
