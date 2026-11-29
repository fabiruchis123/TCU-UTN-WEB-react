import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

export const ARCGIS_WEBMAP_URL =
  'https://utna.maps.arcgis.com/apps/mapviewer/index.html?configurableview=true&webmap=8459dd399d2b4b69a57f62551d0de1b1&theme=light&basemaps=true&center=-85.08777675913116,10.43127933900346&scale=9027.977411';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'arcgis-embedded-map': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        'item-id'?: string;
        theme?: 'light' | 'dark';
        'basemap-gallery-enabled'?: boolean | string;
        'time-bar-enabled'?: boolean | string;
        center?: string;
        scale?: string;
        'portal-url'?: string;
      };
    }
  }
}

interface ArcGISMapViewerProps {
  height?: string;
  theme?: 'light' | 'dark';
  showExternalButton?: boolean;
}

export const ArcGISMapViewer: React.FC<ArcGISMapViewerProps> = ({
  height = '100%',
  theme = 'light',
  showExternalButton = true,
}) => {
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
      {showExternalButton && (
        <a
          href={ARCGIS_WEBMAP_URL}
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

      <arcgis-embedded-map
        style={{
          height: '100%',
          minHeight: '600px',
          width: '100%',
          display: 'block',
        }}
        item-id="8459dd399d2b4b69a57f62551d0de1b1"
        theme={theme}
        basemap-gallery-enabled=""
        time-bar-enabled=""
        center="-85.08777675913116,10.43127933900346"
        scale="9027.977411"
        portal-url="https://utna.maps.arcgis.com"
      />
    </div>
  );
};

export default ArcGISMapViewer;
