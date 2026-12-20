import { useState } from "react";

function GaleriaProducto({ producto }) {
  const [seleccion, setSeleccion] = useState(0);

  const imagenes = producto.galeria?.length
    ? producto.galeria
    : producto.imagen
      ? [producto.imagen]
      : [];

  if (!imagenes.length) {
    return (
      <div className="detalle-producto-placeholder">
        <span aria-hidden="true">📦</span>
        <p>Imagen próximamente</p>
      </div>
    );
  }

  const indice = Math.min(seleccion, imagenes.length - 1);

  return (
    <div className="galeria-producto">
      <div className="galeria-producto-principal">
        <img
          src={imagenes[indice]}
          alt={`${producto.nombre} - Imagen ${indice + 1}`}
          className="detalle-producto-imagen"
        />

        {producto.imagenIlustrativa &&
          producto.versionCatalogo === "ampliado-27" && (
            <small className="galeria-producto-aviso">
              Imagen ilustrativa
            </small>
          )}
      </div>

      {imagenes.length > 1 && (
        <>
          <div
            className="galeria-producto-miniaturas"
            role="group"
            aria-label="Fotografías del producto"
          >
            {imagenes.map((imagen, posicion) => (
              <button
                key={imagen}
                type="button"
                className={
                  posicion === indice
                    ? "galeria-miniatura activa"
                    : "galeria-miniatura"
                }
                aria-label={`Ver imagen ${posicion + 1}`}
                aria-pressed={posicion === indice}
                onClick={() => setSeleccion(posicion)}
              >
                <img
                  src={imagen}
                  alt=""
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          <p
            className="galeria-producto-contador"
            aria-live="polite"
          >
            {indice + 1} / {imagenes.length}
          </p>
        </>
      )}
    </div>
  );
}

export default GaleriaProducto;
