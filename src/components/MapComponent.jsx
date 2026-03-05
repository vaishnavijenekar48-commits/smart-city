
import { MapContainer, TileLayer, Polygon, Popup, Marker, Tooltip } from "react-leaflet";
import "leaflet.heat";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

const coords = {
  1: [
    [18.5304,73.8567],
    [18.5250,73.8700],
    [18.5150,73.8650],
    [18.5204,73.8500]
  ],
  2: [
    [18.5100,73.8400],
    [18.5050,73.8550],
    [18.4950,73.8500],
    [18.5000,73.8350]
  ],
  3: [
    [18.5400,73.8800],
    [18.5350,73.8950],
    [18.5250,73.8900],
    [18.5300,73.8750]
  ]
};
function HeatLayer() {
  const map = useMap();

  useEffect(() => {
    const heatData = [
      [18.5204, 73.8567, 0.9],
      [18.5300, 73.8700, 0.8],
      [18.5000, 73.8400, 0.7],
      [18.5400, 73.8900, 0.6]
    ];

    const heat = window.L.heatLayer(heatData, {
      radius: 25,
      blur: 15
    }).addTo(map);

    return () => map.removeLayer(heat);
  }, [map]);

  return null;
}

function MapComponent({ zones }) {

  return (
    <MapContainer
      center={[18.5204,73.8567]}
      zoom={13}
      style={{height:"100%",width:"100%"}}
    >

      <TileLayer
      
        attribution="OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <HeatLayer />

      {zones.map(zone => (
  <Polygon
    key={zone.id}
    positions={coords[zone.id]}
    pathOptions={{
      color: zone.risk,
      fillOpacity: 0.5,
      className: zone.risk === "red" ? "red-zone" : ""
    }}
  >

    <Popup>
      <b>{zone.name}</b><br/>
      Risk Level: {zone.risk.toUpperCase()}
    </Popup>

    <Tooltip permanent direction="center">
      {zone.name}
    </Tooltip>

  </Polygon>
))}


    </MapContainer>
  );
}

export default MapComponent;