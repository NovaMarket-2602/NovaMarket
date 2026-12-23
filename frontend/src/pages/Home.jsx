import ProductosDestacados from "../components/ProductosDestacados";
import icono0 from "../assets/diseno-final/icono-computacion.svg";
import icono1 from "../assets/diseno-final/icono-perifericos.svg";
import icono2 from "../assets/diseno-final/icono-muebles.svg";
import icono3 from "../assets/diseno-final/icono-almacenamiento-externo.svg";
import icono4 from "../assets/diseno-final/icono-accesorios.svg";

import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";

const categorias = [
  {
    nombre: "Computación",
    valor: "Computación",
    icono: icono0,
  },
  {
    nombre: "Periféricos",
    valor: "Periféricos",
    icono: icono1,
  },
  {
    nombre: "Muebles",
    valor: "Muebles",
    icono: icono2,
  },
  {
    nombre: "Almacenamiento externo",
    valor: "Almacenamiento externo",
    icono: icono3,
  },
  {
    nombre: "Accesorios",
    valor: "Accesorios",
    icono: icono4,
  },
];

function Home() {
  return (
    <>
      <HeroCarousel />

      <section
        className="categorias-home"
        aria-labelledby="titulo-categorias"
      >
        <h2 id="titulo-categorias">
          Explorá nuestras categorías
        </h2>

        <div className="categorias-home__lista">
          {categorias.map((categoria) => (
            <Link
              key={categoria.valor}
              to={`/productos?categoria=${encodeURIComponent(
                categoria.valor
              )}`}
              className="categoria-card"
            >
              <img
                src={categoria.icono}
                alt=""
                width="56"
                height="56"
                style={{ objectFit: "contain", display: "block", margin: "0 auto 12px" }}
              />
              <span>{categoria.nombre}</span>
            </Link>
          ))}
        </div>
      </section>

      <ProductosDestacados />
    </>
  );
}

export default Home;
