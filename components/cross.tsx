export function Cross() {
  return (
    <span className="cross" aria-hidden="true">
      <svg viewBox="0 0 16 24" width="18" height="27">
        <path d="M8 1 V23 M1 7.5 H15" pathLength="1" />
      </svg>
      <span className="sweep" />
    </span>
  );
}
