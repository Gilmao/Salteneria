import { buscarProducto } from "./catalogo";
import { esCelularValido } from "./celular";
import type { Centavos } from "./dinero";
import { ENVIO_GRATIS_DESDE, obtenerTarifaEnvio } from "./zonas";

export interface ItemPedido {
  productoId: string;
  cantidad: number;
}

export interface Pedido {
  cliente: string;
  celular: string;
  zona: string;
  items: ItemPedido[];
}

export interface ResumenPedido {
  subtotalCentavos: Centavos;
  envioCentavos: Centavos;
  totalCentavos: Centavos;
}

export function validarPedido(pedido: Pedido): void {
  if (pedido.cliente.trim().length < 2) {
    throw new Error("Falta el nombre del cliente");
  }
  if (!esCelularValido(pedido.celular)) {
    throw new Error("El celular debe tener 8 dígitos y empezar con 6 o 7");
  }
  if (pedido.items.length === 0) {
    throw new Error("El pedido no tiene productos");
  }
  for (const item of pedido.items) {
    if (!Number.isInteger(item.cantidad) || item.cantidad <= 0) {
      throw new Error(`Cantidad inválida para ${item.productoId}`);
    }
    buscarProducto(item.productoId);
  }
}

export function calcularSubtotal(items: readonly ItemPedido[]): Centavos {
  return items.reduce(
    (total, item) => total + buscarProducto(item.productoId).precioCentavos * item.cantidad,
    0,
  );
}

export function calcularEnvio(zona: string, subtotalCentavos: Centavos): Centavos {
  const tarifa = obtenerTarifaEnvio(zona);
  return subtotalCentavos >= ENVIO_GRATIS_DESDE ? 0 : tarifa;
}

export function calcularResumen(pedido: Pedido): ResumenPedido {
  validarPedido(pedido);
  const subtotalCentavos = calcularSubtotal(pedido.items);
  const envioCentavos = calcularEnvio(pedido.zona, subtotalCentavos);
  return {
    subtotalCentavos,
    envioCentavos,
    totalCentavos: subtotalCentavos + envioCentavos,
  };
}
