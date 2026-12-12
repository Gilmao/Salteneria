import type { Centavos } from "./dinero";

/** Zonas de La Paz donde hacemos delivery y su tarifa. */
export const TARIFAS_ENVIO: Readonly<Record<string, Centavos>> = {
  Centro: 800,
  Sopocachi: 1000,
  Miraflores: 1000,
  Obrajes: 1200,
  Calacoto: 1500,
  "San Miguel": 1500,
};

/** Desde este subtotal, el envío es gratis. */
export const ENVIO_GRATIS_DESDE: Centavos = 15000; // Bs 150

export function obtenerTarifaEnvio(zona: string): Centavos {
  const tarifa = TARIFAS_ENVIO[zona];
  if (tarifa === undefined) {
    throw new Error(`No hacemos envíos a la zona: ${zona}`);
  }
  return tarifa;
}
