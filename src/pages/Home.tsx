import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Map as MapIcon,
  Trees,
  Scale,
  ClipboardList,
  FileDown,
  Mail,
  MapPin,
  Smartphone,
  BarChart3,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import LeafEffect from '../components/LeafEffect';
import InfiniteTreeMarquee from '../components/InfiniteTreeMarquee';

const HERO_SLIDES = [
  {
    image: '/images/Imagen1.webp',
    title: 'La Gestión Integral del Árbol Urbano',
    text: 'Preservar y gestionar nuestros árboles urbanos es clave para la sostenibilidad.',
    btnText: 'Conoce más aquí',
    to: '/nosotros',
  },
  {
    image: '/images/trees/guanacaste.webp',
    title: 'Beneficios del Arbolado Urbano',
    text: 'Los árboles urbanos reducen la contaminación y mejoran la calidad del aire.',
    btnText: 'Explorar Taxonomía',
    to: '/taxonomia',
  },
  {
    image: '/images/Imagen6.webp',
    title: 'Planificación y Cuidado',
    text: 'Una correcta planificación ayuda a mantener un entorno saludable.',
    btnText: 'Abrir Visor SIGARU',
    to: '/sigaru',
  },
  {
    image: '/images/trees/corteza-amarilla.webp',
    title: 'Importancia de los Espacios Verdes',
    text: 'Los parques y jardines urbanos fomentan el bienestar, reducen el estrés y mejoran la calidad de vida.',
    btnText: 'Ver Cartografía',
    to: '/cartografia',
  },
];

const STUDENT_ACTIVITIES = [
  {
    title: 'Diseño del Sistema de Información Geográfica',
    icon: MapPin,
    items: [
      'Desarrollo y actualización de protocolos: salud ocupacional, gestión del riesgo, procedimientos de campo.',
      'Actualización de base de datos: contactos organizacionales, lista taxonómica de especies, otros.',
      'Análisis y/o desarrollo de herramientas: aplicaciones móviles, herramientas de integración de bases de datos.',
      'Prototipado: elaboración de etiquetas para cada árbol individual, construcción de herramientas de campo.',
    ],
  },
  {
    title: 'Censo y evaluación de los árboles',
    icon: Smartphone,
    items: [
      'Registrar la geolocalización y características de cada árbol.',
      'Uso de formularios digitales y aplicaciones móviles.',
      'Verificación de especies con registros fotográficos y bases de datos.',
      'Corrección de geolocalización en el sistema de información geográfica.',
    ],
  },
  {
    title: 'Construcción de herramientas de visualización',
    icon: BarChart3,
    items: [
      'Desarrollo de herramientas web de visualización de datos.',
      'Construcción de cartografía institucional de la cobertura arbórea cantonal.',
      'Desarrollo de un tablero de consulta de servicios ecosistémicos.',
    ],
  },
  {
    title: 'Evaluación de la calidad de la información',
    icon: ShieldCheck,
    items: [
      'Monitoreo y verificación de la información recopilada.',
      'Verificación de precisión en datos recolectados por estudiantes.',
    ],
  },
];

const ECOSYSTEM_MODULES = [
  {
    title: 'Visor SIGARU',
    desc: 'Mapa interactivo en tiempo real con estado fitosanitario y alertas sobre tendido eléctrico.',
    to: '/sigaru',
    icon: Compass,
  },
  {
    title: 'Cartografía CRTM05',
    desc: 'Análisis de dosel urbano, islas de calor y cobertura arbórea por cantón en Guanacaste.',
    to: '/cartografia',
    icon: MapIcon,
  },
  {
    title: 'Taxonomía Regional',
    desc: 'Fichas botánicas de especies nativas y tradicionales adaptadas al bosque seco tropical.',
    to: '/taxonomia',
    icon: Trees,
  },
  {
    title: 'Normativa y Leyes',
    desc: 'Marco legal municipal y ambiental para poda, protección y manejo responsable.',
    to: '/normativa',
    icon: Scale,
  },
  {
    title: 'Solicitudes TCU',
    desc: 'Canal para gobiernos locales y comunidad que solicitan diagnóstico o arborización.',
    to: '/pedidos',
    icon: ClipboardList,
  },
];

export const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const toggleAccordion = (index: number) => setOpenAccordion((prev) => (prev === index ? null : index));

  return (
    <div className="tcu-home-root">
      {/* 1. HERO SHOWCASE */}
      <section className="tcu-hero" aria-label="Presentación TCU-102A">
        <div className="tcu-hero-media">
          {HERO_SLIDES.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.title}
              className={`tcu-hero-img ${currentSlide === index ? 'is-active' : ''}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
          <div className="tcu-hero-scrim" aria-hidden="true" />
        </div>

        <div className="tcu-hero-inner">
          <div className="tcu-hero-copy">
            <p className="tcu-hero-org">Universidad Técnica Nacional · Sede Guanacaste · TCU-102A</p>
            <h1>{HERO_SLIDES[currentSlide].title}</h1>
            <p className="tcu-hero-subtitle">{HERO_SLIDES[currentSlide].text}</p>

            <div className="tcu-hero-actions">
              <Link to="/sigaru" className="tcu-btn-primary">
                <Compass size={18} aria-hidden="true" />
                <span>Explorar Visor SIGARU</span>
              </Link>
              <Link to={HERO_SLIDES[currentSlide].to} className="tcu-btn-secondary">
                <span>{HERO_SLIDES[currentSlide].btnText}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="tcu-hero-controls">
            <div className="tcu-hero-dots" role="tablist" aria-label="Diapositivas">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={currentSlide === idx}
                  aria-label={`Ir a: ${s.title}`}
                  className={`tcu-hero-dot ${currentSlide === idx ? 'is-active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
            <div className="tcu-hero-arrows">
              <button type="button" onClick={prevSlide} aria-label="Diapositiva anterior">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={nextSlide} aria-label="Siguiente diapositiva">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="tcu-hero-strip">
          <div className="tcu-hero-strip-inner">
            <span><strong>5 Cantones</strong> · Liberia, Cañas, Bagaces, Santa Cruz y Nicoya</span>
            <span><strong>+5,500 Ejemplares</strong> · Censo Geoespacial SIGARU</span>
            <span><strong>Proyección CRTM05</strong> · Acceso Público en Tiempo Real</span>
          </div>
        </div>
      </section>

      {/* 2. SCROLL INFINITO DE ÁRBOLES TRADICIONALES Y GALERÍA DE CAMPO */}
      <InfiniteTreeMarquee />

      {/* 3. PROPÓSITO DEL PROYECTO */}
      <section className="tcu-section tcu-purpose-section" style={{ position: 'relative' }}>
        <LeafEffect />
        <div className="tcu-container tcu-purpose-grid">
          <div className="tcu-purpose-copy">
            <h2 className="tcu-section-title">¿De qué trata el proyecto de Arbolado Urbano?</h2>
            <p>
              El propósito de este proyecto es funcionar como una herramienta que potencie el desarrollo de un plan de manejo
              integral del árbol urbano, mediante la articulación de la participación ciudadana, las instituciones locales y la
              universidad. Primeramente, se desarrollará un censo del árbol urbano con el apoyo de herramientas de Sistema de
              Información Geográfica, para la recopilación de datos de campo y el seguimiento del manejo para cada árbol individual.
            </p>
            <p>
              Seguidamente, se dispondrá de dicha información en tiempo real y oportuno en un visor de acceso público. Los procesos
              y herramientas que se construirán en este proyecto se pondrán al servicio de los gobiernos locales, para que sean
              estos quienes se apropien del seguimiento del manejo del arbolado urbano.
            </p>
          </div>
          <div className="tcu-purpose-media">
            <img
              src="/images/grupal.webp"
              alt="Equipo estudiantil y docente del TCU-102A UTN Guanacaste"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 4. NUESTRA META (BANDA INSTITUCIONAL OSCURA) */}
      <section className="tcu-meta-band">
        <div className="tcu-container tcu-meta-inner">
          <h2>Nuestra Meta</h2>
          <p>
            Mejorar la gestión y conservación del arbolado urbano en sitios públicos dentro del perímetro urbano, mediante la
            implementación de tecnologías de información geográfica que permita obtener información precisa y actualizada sobre el
            estado del arbolado, su distribución y necesidades de mantenimiento, para la toma de decisiones informadas por parte
            de los gobiernos locales, en beneficio de la calidad de vida de los habitantes y la sostenibilidad ambiental de la zona
            urbana.
          </p>
        </div>
      </section>

      {/* 5. ECOSISTEMA DE MÓDULOS */}
      <section className="tcu-section tcu-modules-section">
        <div className="tcu-container">
          <div className="tcu-section-head">
            <h2 className="tcu-section-title">Plataforma Técnica y Ciudadana</h2>
            <p className="tcu-section-lead">
              Accede directamente a los visores geoespaciales, mapas de ArcGIS Online, formularios oficiales de ArcGIS Survey123, catálogo de especies, normativa y gestión de solicitudes.
            </p>
          </div>
          <div className="tcu-modules-grid">
            {ECOSYSTEM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.to} to={mod.to} className="tcu-module-link">
                  <div className="tcu-module-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="tcu-module-body">
                    <h3>{mod.title}</h3>
                    <p>{mod.desc}</p>
                  </div>
                  <ArrowUpRight className="tcu-module-arrow" size={18} aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <div className="tcu-arcgis-strip">
            <div className="tcu-arcgis-strip-info">
              <h3>Recolección en campo con ArcGIS Survey123 y ArcGIS Online</h3>
              <p>
                Formularios oficiales del TCU-102A conectados directamente a la plataforma geoespacial ArcGIS:
              </p>
            </div>
            <div className="tcu-arcgis-links">
              <a href="https://arcg.is/0aC0S8" target="_blank" rel="noopener noreferrer" className="tcu-pill-link">
                <span>01 · Datos Generales</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://arcg.is/bLanO" target="_blank" rel="noopener noreferrer" className="tcu-pill-link">
                <span>02 · Dendrometría</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://arcg.is/i0L5r" target="_blank" rel="noopener noreferrer" className="tcu-pill-link">
                <span>03 · Evaluación de Riesgo</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://arcg.is/18C0ii" target="_blank" rel="noopener noreferrer" className="tcu-pill-link">
                <span>04 · Especies</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://arcg.is/z9Snz3" target="_blank" rel="noopener noreferrer" className="tcu-pill-link">
                <span>05 · Informe Final</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link to="/cuentas" className="tcu-pill-link">
                <span>Acceso ArcGIS &amp; Cuentas</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ACTIVIDADES DESARROLLADAS POR LA PERSONA ESTUDIANTE */}
      <section className="tcu-section tcu-activities-section">
        <div className="tcu-container">
          <div className="tcu-section-head">
            <h2 className="tcu-section-title">Actividades desarrolladas por la persona estudiante</h2>
          </div>

          <div className="tcu-accordion-list">
            {STUDENT_ACTIVITIES.map((act, index) => {
              const Icon = act.icon;
              const isOpen = openAccordion === index;
              return (
                <div key={act.title} className={`tcu-accordion-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="tcu-accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleAccordion(index)}
                  >
                    <span className="tcu-accordion-title-wrap">
                      <Icon size={20} className="tcu-accordion-icon" aria-hidden="true" />
                      <span>{act.title}</span>
                    </span>
                    <ChevronDown size={20} className="tcu-accordion-chevron" aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div className="tcu-accordion-panel">
                      <ul>
                        {act.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. COLABORADORES + DESCARGA PDF */}
      <section className="tcu-section tcu-partners-section">
        <div className="tcu-container">
          <div className="tcu-partners-header">
            <h2 className="tcu-section-title">Colaboradores</h2>
            <p className="tcu-section-lead">
              Estas son las instituciones que ya confían en nuestro proyecto y colaboran activamente con nosotros. Si compartes
              nuestra visión y quieres formar parte de esta iniciativa, estaremos encantados de sumar esfuerzos contigo.
              ¡Contáctanos y hagamos equipo!
            </p>
          </div>

          <div className="tcu-logo-marquee" aria-label="Instituciones colaboradoras">
            <div className="tcu-logo-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="tcu-logo-group" aria-hidden={dup === 1 ? true : undefined}>
                  <img src="/images/utn-logo-sin-fondo.png" alt="Logo UTN" loading="lazy" />
                  <img src="/images/acra-logo.png" alt="Logo ACRA" loading="lazy" />
                  <img src="/images/muni-canas-logo.png" alt="Municipalidad de Cañas" loading="lazy" />
                  <img src="/images/muni-liberia.png" alt="Municipalidad de Liberia" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          <div className="tcu-cta-split">
            <div className="tcu-cta-box">
              <h3>¿Deseas articular con tu cantón?</h3>
              <p>Escríbenos para coordinar censos comunitarios, capacitaciones o acceso institucional a SIGARU.</p>
              <Link to="/contacto" className="tcu-btn-primary">
                <Mail size={17} aria-hidden="true" />
                <span>Contactar</span>
              </Link>
            </div>

            <div className="tcu-cta-box tcu-cta-box--highlight">
              <h3>Consulta el resumen del proyecto</h3>
              <p>Para más detalles sobre el proyecto de arbolado urbano, descarga el documento oficial en PDF.</p>
              <a
                href="/docs/TCU-102A. Gestión integral del árbol urbano en mi comunidad.pdf"
                className="tcu-btn-secondary-dark"
                download
              >
                <FileDown size={17} aria-hidden="true" />
                <span>Descargar PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
