import { productosDemo } from "./productosDemo";
import { productosAmpliados } from "./productosAmpliados";

export const DEMO_AMPLIADA =
  import.meta.env.VITE_USAR_API !== "true" &&
  import.meta.env.VITE_CATALOGO_AMPLIADO === "true";

export const catalogoDemo = DEMO_AMPLIADA
  ? productosAmpliados
  : productosDemo;
