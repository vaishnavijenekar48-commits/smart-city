import React, { useState } from 'react';
import Map, { useControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { PolygonLayer, ArcLayer } from '@deck.gl/layers';
import { MapboxOverlay } from '@deck.gl/mapbox';

function DeckGLOverlay(props) {
    const overlay = useControl(() => new MapboxOverlay(props));
    overlay.setProps(props);
    return null;
}

const INITIAL_VIEW_STATE = {
    longitude: 73.82,
    latitude: 18.57,
    zoom: 10.5,
    pitch: 55,
    bearing: 0
};

export default function HexMap({ hexData, showEvacuation, viewMode }) {
    const [hoverInfo, setHoverInfo] = useState(null);

    const polygonLayer = new PolygonLayer({
        id: 'hex-layer',
        data: hexData || [],
        pickable: true,
        stroked: true,
        filled: true,
        extruded: false,
        getPolygon: d => d.polygon,
        getFillColor: d => {
            const val = viewMode === 'combined' ? d.combinedRisk : viewMode === 'flood' ? d.floodRisk : d.trafficRisk;
            if (val > 0.8) return [239, 68, 68, 160]; // critical 
            if (val > 0.4) return [249, 115, 22, 160]; // warning 
            if (val > 0.1) return [16, 185, 129, 110]; // active 
            return [255, 255, 255, 5]; // barely visible background hexes
        },
        getLineColor: [255, 255, 255, 15],
        lineWidthMinPixels: 1,
        onHover: info => setHoverInfo(info),
        transitions: {
            getFillColor: 600,
        }
    });

    // Fake evacuation routes originating from high risk zones to safe zones
    const arcLayer = new ArcLayer({
        id: 'evacuation-routes',
        data: (showEvacuation && hexData) ? hexData.filter(d => d.combinedRisk > 0.7).slice(0, 15) : [],
        getSourcePosition: d => d.center,
        getTargetPosition: d => [73.8236, 18.5501], // University Safe Zone
        getSourceColor: [255, 0, 0, 255],
        getTargetColor: [0, 255, 0, 255],
        getWidth: 3,
        getHeight: 0.5,
        greatCircle: true,
    });

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', background: '#020617' }}>
            <Map
                initialViewState={INITIAL_VIEW_STATE}
                mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
            >
                <DeckGLOverlay
                    layers={[polygonLayer, arcLayer]}
                    interleaved={true}
                />
            </Map>

            <div className="map-mode-badge" style={{
                position: 'absolute', top: 20, left: 20, zIndex: 10, background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: 20, padding: '5px 15px', fontFamily: 'monospace', fontSize: '0.8rem', backdropFilter: 'blur(10px)'
            }}>
                <strong style={{ color: '#00e5ff' }}>VIEW:</strong> {viewMode === 'combined' ? 'COMBINED IMPACT' : viewMode === 'flood' ? 'FLOOD RISK' : 'TRAFFIC DENSITY'}
            </div>

            {
                showEvacuation && (
                    <div style={{ position: 'absolute', top: 60, left: 20, background: 'rgba(220,38,38,0.2)', border: '1px solid rgba(220,38,38,1)', padding: '10px 15px', borderRadius: 5, color: '#fff', fontSize: '0.9rem', fontWeight: 'bold', animation: 'blink 1.5s infinite', zIndex: 10, backdropFilter: 'blur(5px)' }}>
                        <span style={{ marginRight: 8 }}>🚨</span>EVACUATION ROUTES ACTIVE
                    </div>
                )
            }

            {hoverInfo && hoverInfo.object && (
                <div style={{
                    position: 'absolute',
                    zIndex: 20,
                    pointerEvents: 'none',
                    left: hoverInfo.x + 15,
                    top: hoverInfo.y + 15,
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(5px)',
                    color: '#f8fafc',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)'
                }}>
                    <strong style={{ color: '#38bdf8' }}>HEX NODE STATUS</strong><br />
                    Risk:    {(hoverInfo.object.combinedRisk * 100).toFixed(0)}%<br />
                    Flood:   {(hoverInfo.object.floodRisk * 100).toFixed(0)}%<br />
                    Traffic: {(hoverInfo.object.trafficRisk * 100).toFixed(0)}%
                </div>
            )}
        </div >
    );
}
