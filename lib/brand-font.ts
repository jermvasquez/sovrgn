import { readFile } from "node:fs/promises";
import path from "node:path";

export function readBrandFont(file: "Cinzel-Bold.ttf" | "Archivo-Medium.ttf") {
  return readFile(path.join(process.cwd(), "fonts", file));
}
