import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Trees, Camera } from 'lucide-react';

interface TraditionalTree {
  id: string;
  commonName: string;
  scientificName: string;
  role: string;
  image: string;
}

const TRADITIONAL_TREES: TraditionalTree[] = [
  {
    id: 'guanacaste',
    commonName: 'Guanacaste',
    scientificName: 'Enterolobium cyclocarpum',
    role: 'Árbol Nacional · Sombra amplia en parques y campus',
    image: '/images/trees/guanacaste.webp',
  },
  {
    id: 'corteza-amarilla',
    commonName: 'Corteza Amarilla',
    scientificName: 'Handroanthus ochraceus',
    role: 'Floración dorada · Polinizadores del bosque seco',
    image: '/images/trees/corteza-amarilla.webp',
  },
  {
    id: 'roble-sabana',
    commonName: 'Roble Sabana',
    scientificName: 'Tabebuia rosea',
    role: 'Arborización urbana · Corredores biológicos',
    image: '/images/trees/roble-sabana.webp',
  },
  {
    id: 'cenizaro',
    commonName: 'Cenízaro',
    scientificName: 'Samanea saman',
    role: 'Dosel monumental · Regulación térmica urbana',
    image: '/images/trees/cenizaro.webp',
  },
  {
    id: 'malinche',
    commonName: 'Malinche',
    scientificName: 'Delonix regia',
    role: 'Copa aparasolada · Paisaje tradicional cantonal',
    image: '/images/trees/malinche.webp',
  },
];

const FIELD_GALLERY = [
  { src: '/images/Imagen1.webp', caption: 'Censo y georreferenciación en campo' },
  { src: '/images/Imagen2.webp', caption: 'Evaluación fitosanitaria cantonal' },
  { src: '/images/Imagen3.webp', caption: 'Brigadas estudiantiles UTN Guanacaste' },
  { src: '/images/imagen4.webp', caption: 'Registro digital con Survey123' },
  { src: '/images/imagen5.webp', caption: 'Monitoreo de cobertura arbórea' },
  { src: '/images/imagen6.webp', caption: 'Espacios públicos y parques urbanos' },
  { src: '/images/imagen7.webp', caption: 'Articulación comunitaria y municipal' },
  { src: '/images/imagen8.webp', caption: 'Inventario forestal en Región Chorotega' },
];

export const InfiniteTreeMarquee: React.FC = () => {
  return (
    <section className="tcu-marquee-section" aria-label="Galería continua de árboles tradicionales de Guanacaste">
      <div className="tcu-marquee-header">
        <div>
          <h2 className="tcu-section-title">Patrimonio Arbóreo de Guanacaste</h2>
          <p className="tcu-section-lead">
            Especies tradicionales y nativas monitoreadas en el censo urbano para proteger la sombra, la biodiversidad y la seguridad vial.
          </p>
        </div>
        <Link to="/taxonomia" className="tcu-pill-link">
          <Trees size={16} aria-hidden="true" />
          <span>Explorar catálogo taxonómico</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* Track 1: Árboles Tradicionales (scroll infinito fluido GPU) */}
      <div className="tcu-marquee-viewport">
        <div className="tcu-marquee-track tcu-marquee-track--forward">
          {[...TRADITIONAL_TREES, ...TRADITIONAL_TREES].map((tree, idx) => (
            <Link
              key={`${tree.id}-${idx}`}
              to="/taxonomia"
              className="tcu-tree-card"
              tabIndex={idx >= TRADITIONAL_TREES.length ? -1 : 0}
              aria-hidden={idx >= TRADITIONAL_TREES.length ? true : undefined}
            >
              <div className="tcu-tree-card-media">
                <img
                  src={tree.image}
                  alt={`${tree.commonName} (${tree.scientificName})`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="tcu-tree-card-body">
                <h3>{tree.commonName}</h3>
                <p className="tcu-tree-scientific">{tree.scientificName}</p>
                <p className="tcu-tree-role">{tree.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Track 2: Galería de Campo UTN (dirección inversa) */}
      <div className="tcu-marquee-subbar">
        <Camera size={15} aria-hidden="true" />
        <span>Registro de campo · Brigadas TCU-102A en cantones de Guanacaste</span>
      </div>

      <div className="tcu-marquee-viewport">
        <div className="tcu-marquee-track tcu-marquee-track--reverse">
          {[...FIELD_GALLERY, ...FIELD_GALLERY].map((item, idx) => (
            <figure
              key={`field-${idx}`}
              className="tcu-field-frame"
              aria-hidden={idx >= FIELD_GALLERY.length ? true : undefined}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfiniteTreeMarquee;
