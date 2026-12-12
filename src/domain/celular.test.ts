import { describe, expect, it } from "vitest";
import { esCelularValido } from "./celular";

describe("esCelularValido", () => {
  it.each(["71234567", "60123456", "712 345 67", "7123-4567"])("acepta %s", (celular) => {
    expect(esCelularValido(celular)).toBe(true);
  });

  it.each(["21234567", "7123456", "712345678", "7123456a", ""])("rechaza %s", (celular) => {
    expect(esCelularValido(celular)).toBe(false);
  });
});
