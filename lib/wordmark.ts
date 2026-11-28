/** SOVEREIGN with E, E, and I held back, so the bright letters read SOV R GN. */
export const wordmarkLetters = [
  { char: "S", ghost: false },
  { char: "O", ghost: false },
  { char: "V", ghost: false },
  { char: "E", ghost: true },
  { char: "R", ghost: false },
  { char: "E", ghost: true },
  { char: "I", ghost: true },
  { char: "G", ghost: false },
  { char: "N", ghost: false },
] as const;

export const plainWordmark = "SOVRGN";
