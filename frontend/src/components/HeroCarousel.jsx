
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import banner1 from "../assets/banners/banner-1.webp";
import banner2 from "../assets/banners/banner-2.webp";
import banner3 from "../assets/banners/banner-3.webp";

import categoriaBanner0 from "../assets/diseno-final/banner-computacion.webp";
import categoriaBanner1 from "../assets/diseno-final/banner-perifericos.webp";
import categoriaBanner2 from "../assets/diseno-final/banner-muebles.webp";
import categoriaBanner3 from "../assets/diseno-final/banner-almacenamientoexterno.webp";
import categoriaBanner4 from "../assets/diseno-final/banner-accesorios.webp";

import "./HeroCarousel.css";

const bannersAnteriores = [
  { imagen: banner1, descripcion: "Promoción tecnológica NovaMarket 1" },
  { imagen: banner2, descripcion: "Promoción tecnológica NovaMarket 2" },
  { imagen: banner3, descripcion: "Promoción tecnológica NovaMarket 3" },
];

const bannersAmpliados = [
  {
    imagen: categoriaBanner0,
    descripcion: "Explorá Computación",
    destino: "/productos?categoria=Computaci%C3%B3n",
  },
  {
    imagen: categoriaBanner1,
    descripcion: "Explorá Periféricos",
    destino: "/productos?categoria=Perif%C3%A9ricos",
  },
  {
    imagen: categoriaBanner2,
    descripcion: "Explorá Muebles",
    destino: "/productos?categoria=Muebles",
  },
  {
    imagen: categoriaBanner3,
    descripcion: "Explorá Almacenamiento externo",
    destino: "/productos?categoria=Almacenamiento%20externo",
  },
  {
    imagen: categoriaBanner4,
    descripcion: "Explorá Accesorios",
    destino: "/productos?categoria=Accesorios",
  }
];

const banners =
  import.meta.env.VITE_CATALOGO_AMPLIADO === "true"
    ? bannersAmpliados
    : bannersAnteriores;

function HeroCarousel() {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (pausado) return;

    const intervalo = setInterval(() => {
      setActivo((anterior) => (anterior + 1) % banners.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, [activo, pausado]);

  const anterior = () => {
    setActivo((actual) => (actual - 1 + banners.length) % banners.length);
  };

  const siguiente = () => {
    setActivo((actual) => (actual + 1) % banners.length);
  };

  return (
    <section
      className="hero-carousel"
      aria-label="Novedades de NovaMarket"
      aria-roledescription="carrusel"
    >
      <div className="hero-carousel__contenido">
        {banners.map((banner, indice) => (
          <Link
            key={banner.imagen}
            to={banner.destino ?? "/productos"}
            className={`hero-carousel__slide ${
              indice === activo ? "hero-carousel__slide--activo" : ""
            }`}
            aria-hidden={indice !== activo}
            tabIndex={indice === activo ? 0 : -1}
          >
            <img
              src={banner.imagen}
              alt={banner.descripcion}
              loading={indice === 0 ? "eager" : "lazy"}
            />
          </Link>
        ))}

        <button
          type="button"
          className="hero-carousel__flecha hero-carousel__flecha--izquierda"
          onClick={anterior}
          aria-label="Banner anterior"
        >
          &#10094;
        </button>

        <button
          type="button"
          className="hero-carousel__flecha hero-carousel__flecha--derecha"
          onClick={siguiente}
          aria-label="Siguiente banner"
        >
          &#10095;
        </button>
      </div>

      <div className="hero-carousel__controles">
        <button
          type="button"
          className="hero-carousel__pausa"
          onClick={() => setPausado(valor => !valor)}
        >
          {pausado ? "Reproducir carrusel" : "Pausar carrusel"}
        </button>
      </div>

      <div className="hero-carousel__indicadores" aria-label="Elegir banner">
        {banners.map((banner, indice) => (
          <button
            key={banner.imagen}
            type="button"
            className={`hero-carousel__punto ${
              indice === activo ? "hero-carousel__punto--activo" : ""
            }`}
            onClick={() => setActivo(indice)}
            aria-label={`Mostrar banner ${indice + 1}`}
            aria-current={indice === activo ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroCarousel;
