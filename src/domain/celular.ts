/** Celular boliviano: 8 dígitos y empieza con 6 o 7. Acepta espacios y guiones. */
export function esCelularValido(celular: string): boolean {
  const limpio = celular.replace(/[\s-]/g, "");
  return /^[67]\d{7}$/.test(limpio);
}
