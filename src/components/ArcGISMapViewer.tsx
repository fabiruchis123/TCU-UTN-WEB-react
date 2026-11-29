import React, { useState } from 'react';
import { ExternalLink, Globe, Loader2 } from 'lucide-react';

export const ARCGIS_WEBMAP_URL =
  'https://utna.maps.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=8459dd399d2b4b69a57f62551d0de1b1&theme=light&basemaps=true&center=-85.08777675913116,10.43127933900346&scale=9027.977411';

interface ArcGISMapViewerProps {
  title?: string;
  height?: string;
  theme?: 'light' | 'dark';
  showExternalButton?: boolean;
}

export const ArcGISMapViewer: React.FC<ArcGISMapViewerProps> = ({
  title = 'Visor Geoespacial ArcGIS Online · UTN Guanacaste',
  height = '100%',
  theme = 'light',
  showExternalButton = true,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  const mapUrl = `https://utna.maps.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=8459dd399d2b4b69a57f62551d0de1b1&theme=${theme}&basemaps=true&center=-85.08777675913116,10.43127933900346&scale=9027.977411`;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        minHeight: '600px',
        backgroundColor: theme === 'dark' ? '#0b1329' : '#f8fafc',
        overflow: 'hidden',
        flex: 1,
      }}
    >
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            backgroundColor: theme === 'dark' ? '#0b1329' : '#f8fafc',
            color: theme === 'dark' ? '#e2e8f0' : '#1e293b',
            zIndex: 5,
          }}
        >
          <Loader2 size={32} color="#47c73b" className="arcgis-spin" />
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            Cargando mapa interactivo de ArcGIS Online (UTN)...
          </span>
          <style>{`
            @keyframes arcgisSpin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .arcgis-spin {
              animation: arcgisSpin 1s linear infinite;
            }
          `}</style>
        </div>
      )}

      {showExternalButton && (
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Abrir mapa completo en ArcGIS Online"
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            zIndex: 15,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '8px',
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            color: '#f8fafc',
            border: '1px solid rgba(71, 199, 59, 0.45)',
            fontSize: '0.8rem',
            fontWeight: 600,
            textDecoration: 'none',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <Globe size={14} color="#47c73b" />
          <span>Abrir en ArcGIS</span>
          <ExternalLink size={13} />
        </a>
      )}

      <iframe
        src={mapUrl}
        title={title}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '600px',
          border: 0,
          display: 'block',
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setIsLoading(false)}
      />
    </div>
  );
};

export default ArcGISMapViewer;
