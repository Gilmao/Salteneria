import { describe, expect, it } from "vitest";
import { formatearBs } from "./dinero";

describe("formatearBs", () => {
  it("usa punto para miles y coma para decimales", () => {
    expect(formatearBs(113050)).toBe("Bs 1.130,50");
    expect(formatearBs(900)).toBe("Bs 9,00");
  });
});
