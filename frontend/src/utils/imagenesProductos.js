const codigos = new Set(["C_01","C_02","C_03","P_01","P_02","P_03","P_04","P_05","P_06","P_07","P_08","P_09","M_01","M_02","M_03","M_04","M_05","A_01","E_01","E_02"]);

const codigosAmpliados = new Set(["P_01", "P_03"]);

export function datosImagenProducto(
  codigo,
  imagenOficial,
  versionCatalogo = "legacy"
) {
  if (imagenOficial && imagenOficial.trim()) {
    return {
      imagen: imagenOficial.trim(),
      imagenIlustrativa: false,
    };
  }

  const anterior =
    versionCatalogo === "legacy" && codigos.has(codigo);

  const ampliado =
    versionCatalogo === "ampliado-27" &&
    codigosAmpliados.has(codigo);

  const carpeta = ampliado
    ? "productos/ampliado-27/"
    : "productos/";

  return {
    imagen: anterior || ampliado
      ? import.meta.env.BASE_URL + carpeta + codigo + ".webp"
      : "",
    imagenIlustrativa: anterior || ampliado,
  };
}
