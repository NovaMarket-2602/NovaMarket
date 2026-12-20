import galeriasProductos from "../data/galeriasProductos.json";

const codigos = new Set([
  "C_01", "C_02", "C_03",
  "P_01", "P_02", "P_03", "P_04", "P_05",
  "P_06", "P_07", "P_08", "P_09",
  "M_01", "M_02", "M_03", "M_04", "M_05",
  "A_01", "E_01", "E_02"
]);

export function datosImagenProducto(
  codigo,
  imagenOficial,
  versionCatalogo = "legacy"
) {
  const base = import.meta.env.BASE_URL;

  if (
    versionCatalogo === "ampliado-27" &&
    Object.hasOwn(galeriasProductos, codigo)
  ) {
    const galeria = galeriasProductos[codigo].map(
      archivo => base + "productos/ampliado-27/" + archivo
    );

    return {
      imagen: galeria[0],
      galeria,
      imagenIlustrativa: false,
    };
  }

  if (imagenOficial && imagenOficial.trim()) {
    const imagen = imagenOficial.trim();

    return {
      imagen,
      galeria: [imagen],
      imagenIlustrativa: false,
    };
  }

  const anterior =
    versionCatalogo === "legacy" && codigos.has(codigo);

  const imagen = anterior
    ? base + "productos/" + codigo + ".webp"
    : "";

  return {
    imagen,
    galeria: imagen ? [imagen] : [],
    imagenIlustrativa: anterior,
  };
}
