/** Montos en centavos de boliviano (enteros). Bs 9,00 se guarda como 900. */
export type Centavos = number;

/** 113050 → "Bs 1.130,50" */
export function formatearBs(centavos: Centavos): string {
  const signo = centavos < 0 ? "-" : "";
  const absoluto = Math.abs(centavos);
  const enteros = Math.floor(absoluto / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const decimales = (absoluto % 100).toString().padStart(2, "0");
  return `${signo}Bs ${enteros},${decimales}`;
}
