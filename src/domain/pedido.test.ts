import { describe, expect, it } from "vitest";
import { calcularEnvio, calcularResumen, calcularSubtotal, type Pedido } from "./pedido";

const base: Pedido = {
  cliente: "Rosa Mamani",
  celular: "71234567",
  zona: "Sopocachi",
  items: [
    { productoId: "saltena-pollo", cantidad: 3 },
    { productoId: "mocochinchi", cantidad: 2 },
  ],
};

describe("calcularSubtotal", () => {
  it("suma precio por cantidad de cada producto", () => {
    expect(calcularSubtotal(base.items)).toBe(3900); // 3 × 9 + 2 × 6
  });
});

describe("calcularEnvio", () => {
  it("cobra la tarifa de la zona si el subtotal es menor a Bs 150", () => {
    expect(calcularEnvio("Calacoto", 14999)).toBe(1500);
  });

  it("el envío es gratis desde Bs 150", () => {
    expect(calcularEnvio("Calacoto", 15000)).toBe(0);
  });

  it("rechaza zonas sin delivery", () => {
    expect(() => calcularEnvio("El Alto", 5000)).toThrow("No hacemos envíos");
  });
});

describe("calcularResumen", () => {
  it("devuelve subtotal, envío y total", () => {
    expect(calcularResumen(base)).toEqual({
      subtotalCentavos: 3900,
      envioCentavos: 1000,
      totalCentavos: 4900,
    });
  });

  it("rechaza un celular inválido", () => {
    expect(() => calcularResumen({ ...base, celular: "21234567" })).toThrow("8 dígitos");
  });

  it("rechaza un pedido vacío", () => {
    expect(() => calcularResumen({ ...base, items: [] })).toThrow("no tiene productos");
  });

  it("rechaza cantidades no enteras o negativas", () => {
    const items = [{ productoId: "saltena-carne", cantidad: 1.5 }];
    expect(() => calcularResumen({ ...base, items })).toThrow("Cantidad inválida");
  });

  it("rechaza productos que no están en el catálogo", () => {
    const items = [{ productoId: "api-morado", cantidad: 1 }];
    expect(() => calcularResumen({ ...base, items })).toThrow("Producto no encontrado");
  });
});
