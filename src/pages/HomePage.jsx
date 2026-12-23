import React, { useState } from "react";
import "./HomePage.css";
import HomeVideo2 from "../assets/Home/Home_Seccion3.mp4";
import image4 from "../assets/Home/Logo_AGNegro.PNG";
import HomeVideo3 from "../assets/Home/videonuevo.mp4";
import seccion2 from "../assets/Home/Home_Seccion2.jpeg";

const TEXTOS = {
  es: {
    ubicacion: "Valle de San Andrés Tuxtla, Veracruz",
    casaTitulo: "CASA AG",
    casaP1:
      "Casa Antonio González es más que una historia; unidas por un hilo conductor, vive el deseo de construir un nuevo legado mexicano, creada desde el concepto y sus primeros pasos de la mente de nuestro fundador, quien lleva el mismo nombre.",
    casaMarcasIntro: "Nuestras marcas",
    casaMarcasLista:
      "Bodega Antonio González, AG Purple Effervescense, Reina del Vino, Festival VV y Experiencia VV",
    casaMarcasCierre: "conforman hoy un solo universo.",
    historiaTitulo: "Desde 1522",
    historiaP1A:
      "En el año 1522, durante los albores del mestizaje y el nacimiento de una nueva cultura, el capitán de Cortés, Gonzalo de Sandoval, llega a estas tierras, registrando lo que hoy se convierte en un linaje cargado de temple, tierra y carácter; pues en esa misma época, en lo profundo de la selva mística de Los Tuxtlas, los nativos ya elaboraban un vino ceremonial conocido como ",
    historiaP1B: ", también llamado el ",
    historiaP2A:
      "El apellido González encuentra su raíz en un Gonzalo, trazando una línea de continuidad que ha atravesado más de cinco siglos. El tiempo, caprichoso pero preciso, volvió a pronunciar ese nombre en 2015 con el primer festival del ",
    historiaP2B:
      ", impulsado por un alcalde de la región que lo portaba. No fue coincidencia, sino antesala: años después, nuestro fundador, con apenas 25 años, reconoció el valor oculto en su tierra, la destreza de sus artesanos, la fuerza de sus tradiciones y la dignidad de su esfuerzo. Así, lo que parecía historia se reveló como destino y, en ese cruce único entre linaje y visión, nació ",
    historiaP2C: " como una obra irrepetible.",
    vinoPaz: "“Vino de paz”",
    placeholderImg: "Espacio para imagen",
  },
  en: {
    ubicacion: "San Andrés Tuxtla Valley, Veracruz",
    casaTitulo: "CASA AG",
    casaP1:
      "Casa Antonio González is more than a story; united by a common thread, it embodies the desire to build a new Mexican legacy, created from the concept and its very first steps in the mind of our founder, who bears the same name.",
    casaMarcasIntro: "Our brands",
    casaMarcasLista:
      "Bodega Antonio González, AG Purple Effervescense, Reina del Vino, Festival VV and Experiencia VV",
    casaMarcasCierre: "today form a single universe.",
    historiaTitulo: "Since 1522",
    historiaP1A:
      "In the year 1522, during the dawn of mestizaje and the birth of a new culture, Cortés’s captain, Gonzalo de Sandoval, arrived in these lands, recording what today becomes a lineage forged in resilience, earth, and character; for in that same era, deep within the mystical jungle of Los Tuxtlas, the natives already crafted a ceremonial wine known as ",
    historiaP1B: ", also called the ",
    historiaP2A:
      "The González surname finds its root in a Gonzalo, tracing a line of continuity that has crossed more than five centuries. Time, capricious yet precise, spoke that name again in 2015 with the first ",
    historiaP2B:
      " festival, championed by a local mayor who bore it. It was no coincidence, but a prelude: years later, our founder, at just 25 years old, recognized the hidden value in his land, the skill of its artisans, the strength of its traditions, and the dignity of its effort. Thus, what seemed like history revealed itself as destiny, and at that unique crossroads of lineage and vision, ",
    historiaP2C: " was born as an unrepeatable work.",
    vinoPaz: "“Wine of peace”",
    placeholderImg: "Image space",
  },
};

const HomePage = () => {
  const [lang, setLang] = useState("es");
  const t = TEXTOS[lang];

  return (
    <div className="home-container">
      {/* ===== HEADER BAR CON SWITCH ES / EN ===== */}
      <header className="main-header-bar">
        <img
          src={image4}
          className="header-logo"
          alt="Bodega Antonio González"
        />

        <div className="lang-switch" role="group" aria-label="Cambiar idioma">
          <button
            type="button"
            className={`lang-btn ${lang === "es" ? "active" : ""}`}
            onClick={() => setLang("es")}
          >
            ES
          </button>
          <span className="lang-sep">|</span>
          <button
            type="button"
            className={`lang-btn ${lang === "en" ? "active" : ""}`}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
      </header>

      {/* ===== SECCIÓN 1: HERO FULL-BLEED (100% ANCHO) ===== */}
      <section className="seccion-hero">
        <img
          src={seccion2}
          className="full-width-img1"
          alt="Valle de San Andrés Tuxtla, Veracruz"
        />
        <div className="hero-gradient" />
        <div className="contenido-texto-fijo">
          <p>{t.ubicacion}</p>
        </div>
      </section>

      {/* ===== SECCIÓN 2: CASA AG (2 COLUMNAS: ESPACIO IMAGEN + TEXTO A LA DERECHA) ===== */}
      <section className="seccion-casa">
        <div className="casa-grid">
          <div className="casa-media-slot">
            {/* Cuando tengas la imagen de Casa AG, descomenta y coloca el import arriba:
            <img src={imagenCasaAG} alt="Casa AG" className="casa-media-img" />
            */}
            <div className="casa-media-placeholder">
              <span>{t.placeholderImg}</span>
            </div>
          </div>

          <div className="casa-text-col">
            <h2 className="casa-title">{t.casaTitulo}</h2>
            <div className="casa-copy">
              <p>{t.casaP1}</p>
              <p className="casa-marcas">
                {t.casaMarcasIntro}
                <br />
                <em>{t.casaMarcasLista}</em>
                <br />
                {t.casaMarcasCierre}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN 3: DESDE 1522 (EDITORIAL OSCURA) ===== */}
      <section className="seccion-historia">
        <div className="historia-grid">
          <div className="historia-text-col">
            <h2 className="historia-title">{t.historiaTitulo}</h2>
            <div className="historia-copy">
              <p>
                {t.historiaP1A}
                <em className="texto-blanco">“Xoxogo”</em>
                {t.historiaP1B}
                <em className="texto-blanco">{t.vinoPaz}</em>.
              </p>
              <p>
                {t.historiaP2A}
                <em className="texto-blanco">“Xoxogo”</em>
                {t.historiaP2B}
                <strong>Bodega Antonio González</strong>
                {t.historiaP2C}
              </p>
            </div>
          </div>

          <div className="video-vertical-wrapper">
            <video autoPlay muted loop playsInline className="video-vertical">
              <source src={HomeVideo3} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ===== SECCIÓN 4: REINA DEL VINO (SOLO VIDEO LIMPIO + HOVER) ===== */}
      <section className="video-extra-section">
        <a
          href="https://reinadelvino.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="video-extra-link"
          aria-label="Visitar Reina del Vino"
        >
          <video autoPlay muted loop playsInline className="video-extra">
            <source src={HomeVideo2} type="video/mp4" />
          </video>
        </a>
      </section>
    </div>
  );
};

export default HomePage;