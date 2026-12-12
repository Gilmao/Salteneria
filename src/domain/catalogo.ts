import type { Centavos } from "./dinero";

export type Categoria = "salteña" | "bebida";

export interface Producto {
  id: string;
  nombre: string;
  categoria: Categoria;
  precioCentavos: Centavos;
}

export const CATALOGO: readonly Producto[] = [
  { id: "saltena-pollo", nombre: "Salteña de pollo", categoria: "salteña", precioCentavos: 900 },
  { id: "saltena-carne", nombre: "Salteña de carne", categoria: "salteña", precioCentavos: 900 },
  { id: "saltena-picante", nombre: "Salteña picante", categoria: "salteña", precioCentavos: 1000 },
  { id: "mocochinchi", nombre: "Mocochinchi (vaso)", categoria: "bebida", precioCentavos: 600 },
  { id: "refresco", nombre: "Refresco 500 ml", categoria: "bebida", precioCentavos: 700 },
];

export function buscarProducto(id: string): Producto {
  const producto = CATALOGO.find((p) => p.id === id);
  if (!producto) {
    throw new Error(`Producto no encontrado: ${id}`);
  }
  return producto;
}
