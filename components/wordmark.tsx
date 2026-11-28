import { wordmarkLetters } from "@/lib/wordmark";

export function Wordmark() {
  return (
    <div className="wordmark load" role="img" aria-label="SOVRGN">
      {wordmarkLetters.map((letter, index) => (
        <span
          key={`${letter.char}-${index}`}
          data-ghost={letter.ghost ? "true" : undefined}
          aria-hidden="true"
        >
          {letter.char}
        </span>
      ))}
    </div>
  );
}
