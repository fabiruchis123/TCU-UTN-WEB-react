# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Gobiernos locales (municipalidades de Liberia, Cañas, Bagaces, Carrillo, Santa Cruz y Nicoya), ciudadanía y comunidad universitaria de la Universidad Técnica Nacional (UTN, Sede Guanacaste).
- **Jobs:** Consultar el censo geoespacial del arbolado urbano en tiempo real (SIGARU y Cartografía), identificar especies nativas y tradicionales (Taxonomía), revisar normativa vigente, presentar o dar seguimiento a solicitudes de manejo/siembra/poda (Pedidos), y operar formularios de campo exclusivamente con ArcGIS Survey123 y ArcGIS Online.

## Product Purpose

Funcionar como herramienta pública e institucional de la UTN (TCU-102A: Gestión Integral del Árbol Urbano en mi Comunidad) que articula participación ciudadana, gobiernos locales y universidad para censar, monitorear y planificar el manejo del arbolado urbano en Guanacaste.

## Positioning

Plataforma universitaria pública con visor geoespacial interactivo (SIGARU + Cartografía CRTM05), catálogo taxonómico de árboles tradicionales y nativos, integración con flujos de campo Survey123 y gestión comunitaria de solicitudes, respaldada por la UTN Sede Guanacaste.

## Operating Context

- Uso tanto en escritorio (gestores municipales, investigadores, estudiantes) como en dispositivos móviles en campo o consulta ciudadana.
- Visores técnicos interactivos (SIGARU y Cartografía) que requieren respuesta fluida a 60fps sin bloqueos al mover el cursor, hacer zoom o filtrar capas.
- Contenido institucional en español (Costa Rica / Guanacaste).

## Capabilities and Constraints

- **Stack:** React 18 + TypeScript + Vite 6 + React Router 7 + Lucide Icons + Bootstrap 5 (en transición hacia sistema de diseño propio de alto rendimiento).
- **Routes & Modules:** Home (`/`), Nosotros (`/nosotros`), Áreas (`/areas`), Tutoriales (`/tutoriales`), Cuentas (`/cuentas`), Informe (`/informe`), Informe Final (`/informe-final`), Contacto (`/contacto`), SIGARU (`/sigaru`), Cartografía (`/cartografia`), Normativa (`/normativa`), Taxonomía (`/taxonomia`), Pedidos (`/pedidos`).
- **Constraint:** Conservar intacto todo el contenido factual, datos de SIGARU, Cartografía, Taxonomía, Normativa, Pedidos, Survey123 y la identidad institucional UTN TCU-102A.

## Brand Commitments

- **Institución:** Universidad Técnica Nacional (UTN) — Sede Guanacaste, Proyecto TCU-102A.
- **Activos confirmados:** Logotipos UTN (`logo-utn.png`, `utn-logo-sin-fondo.png`), Logotipos TCU (`Logotipo TCU blanco.png`, `Logotipo TCU color.png`), logos municipales (`muni-liberia.png`, `muni-canas-logo.png`, `acra-logo.png`), documento oficial PDF en `public/docs/`.
- **Identidad temática:** Especies arbóreas tradicionales y nativas de Guanacaste y Costa Rica (Guanacaste, Corteza Amarilla, Roble Sabana, Cenízaro, Malinche).

## Evidence on Hand

- Datasets estructurados en `src/data/` (`sigaruData.ts`, `cartografiaData.ts`, `taxonomiaData.ts`, `normativaData.ts`, `pedidosData.ts`, `survey123Data.ts`).
- Fotografía real de campo y equipo en `public/images/` (requiere compresión WebP por pesos de 1.5–7.6 MB).

## Product Principles

1. **Claridad institucional y territorial:** Que cualquier ciudadano o gestor municipal entienda en segundos qué es TCU-102A y cómo acceder al visor o hacer una solicitud.
2. **Fluidez técnica a 60fps:** Los visores SIGARU/Cartografía y los recorridos visuales nunca deben trabar el hilo principal ni descargar megabytes innecesarios.
3. **Arraigo en el bosque seco y arbolado de Guanacaste:** La identidad visual honra los árboles tradicionales de la región con rigor universitario, nunca con plantillas genéricas.
