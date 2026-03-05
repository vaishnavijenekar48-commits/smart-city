import { useEffect, useRef } from "react";
import * as Cesium from "cesium";

function ThreeDMap({ floodLevel }) {
  const viewerRef = useRef(null);
  const viewerInstance = useRef(null);
  const mapEntities = useRef({ flood: [], traffic: [], solutions: [] });

  useEffect(() => {
    // 1. Initialize Map
    const viewer = new Cesium.Viewer(viewerRef.current, {
      terrain: Cesium.Terrain.fromWorldTerrain(),
      animation: true,
      timeline: false,
      baseLayerPicker: true,
      shouldAnimate: true
    });

    // 2. Straight Top-Down View over Pune
    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(73.8567, 18.5204, 15000), 
      orientation: { pitch: Cesium.Math.toRadians(-90) }
    });

    Cesium.createOsmBuildingsAsync().then((tileset) => {
      viewer.scene.primitives.add(tileset);
    });

    // 3. INFINITE TRAFFIC LOOP
    const start = Cesium.JulianDate.fromIso8601("2024-01-01T00:00:00Z");
    const stop = Cesium.JulianDate.addSeconds(start, 60, new Cesium.JulianDate());

    viewer.clock.startTime = start.clone();
    viewer.clock.stopTime = stop.clone();
    viewer.clock.currentTime = start.clone();
    viewer.clock.clockRange = Cesium.ClockRange.LOOP_STOP; 
    viewer.clock.multiplier = 5; 

    const createTraffic = (pathCoords, color) => {
      const positionProperty = new Cesium.SampledPositionProperty();
      positionProperty.setInterpolationOptions({
        interpolationDegree: 2,
        interpolationAlgorithm: Cesium.HermitePolynomialApproximation
      });

      pathCoords.forEach((coord, index) => {
        const timeOffset = index * (60 / (pathCoords.length - 1));
        const time = Cesium.JulianDate.addSeconds(start, timeOffset, new Cesium.JulianDate());
        positionProperty.addSample(time, Cesium.Cartesian3.fromDegrees(coord.lon, coord.lat, 50));
      });

      const entity = viewer.entities.add({
        position: positionProperty,
        point: { 
          pixelSize: 18, color: color, outlineWidth: 2, 
          outlineColor: Cesium.Color.BLACK, disableDepthTestDistance: Number.POSITIVE_INFINITY 
        }
      });
      mapEntities.current.traffic.push(entity);
    };

    createTraffic([
      { lon: 73.7898, lat: 18.5590 }, { lon: 73.8236, lat: 18.5501 }, { lon: 73.8500, lat: 18.5308 }
    ], Cesium.Color.LIME); 
    
    createTraffic([
      { lon: 73.8077, lat: 18.5074 }, { lon: 73.8400, lat: 18.5150 }, { lon: 73.8580, lat: 18.5010 }
    ], Cesium.Color.YELLOW); 
    
    createTraffic([
      { lon: 73.9143, lat: 18.5679 }, { lon: 73.8880, lat: 18.5360 }, { lon: 73.8750, lat: 18.5200 }
    ], Cesium.Color.RED); 

    viewerInstance.current = viewer;

    return () => {
      viewer.destroy();
    };
  }, []);

  // 4. FLOOD ZONES & MULTIPLE EVACUATION ROUTES
  useEffect(() => {
    if (!viewerInstance.current) return;
    const viewer = viewerInstance.current;

    mapEntities.current.flood.forEach(e => viewer.entities.remove(e));
    mapEntities.current.solutions.forEach(e => viewer.entities.remove(e));
    mapEntities.current.flood = [];
    mapEntities.current.solutions = [];

    if (floodLevel <= 0) return;

    // 6 Flood Zones
    const zones = [
      { name: "SHIVAJINAGAR", lon: 73.8500, lat: 18.5308, risk: 1.5 },
      { name: "KOTHRUD", lon: 73.8077, lat: 18.5074, risk: 0.8 },
      { name: "BANER", lon: 73.7898, lat: 18.5590, risk: 1.0 },
      { name: "HADAPSAR", lon: 73.9270, lat: 18.5089, risk: 1.8 },
      { name: "VIMAN NAGAR", lon: 73.9143, lat: 18.5679, risk: 1.2 },
      { name: "SWARGATE", lon: 73.8580, lat: 18.5010, risk: 1.4 }
    ];

    zones.forEach(zone => {
      const intensity = floodLevel * zone.risk;
      if (intensity < 0.3) return; 

      let floodColor = intensity > 2.0 ? Cesium.Color.RED.withAlpha(0.5) :
                       intensity > 1.2 ? Cesium.Color.ORANGE.withAlpha(0.5) :
                       Cesium.Color.YELLOW.withAlpha(0.5);

      const combinedText = `${zone.name}\nEst. Impact: ${Math.floor(intensity * 4500)} ppl`;

      const floodCircle = viewer.entities.add({
        position: Cesium.Cartesian3.fromDegrees(zone.lon, zone.lat),
        ellipse: {
          semiMinorAxis: 800 * intensity,
          semiMajorAxis: 800 * intensity,
          material: floodColor,
          outline: true, outlineColor: Cesium.Color.BLACK
        },
        label: { 
          text: combinedText, font: "bold 13pt sans-serif", fillColor: Cesium.Color.WHITE, 
          outlineColor: Cesium.Color.BLACK, outlineWidth: 4, style: Cesium.LabelStyle.FILL_AND_OUTLINE,
          showBackground: true, backgroundColor: Cesium.Color.BLACK.withAlpha(0.8),
          disableDepthTestDistance: Number.POSITIVE_INFINITY 
        }
      });
      mapEntities.current.flood.push(floodCircle);
    });

    // 5. MULTIPLE SAFE ZONES & ROUTES (Triggers at Severe level)
    if (floodLevel >= 1.2) {
      
      // FIX: Changed Noble Hospital to Command Hospital (Camp area) to keep it safely out of the Hadapsar flood zone
      const safeZones = [
        { name: "SAFE ZONE: UNIVERSITY", lon: 73.8236, lat: 18.5501 },
        { name: "SAFE ZONE: SASSOON HOSP", lon: 73.8732, lat: 18.5284 },
        { name: "SAFE ZONE: COMMAND HOSP", lon: 73.8884, lat: 18.5028 } 
      ];

      safeZones.forEach(sz => {
        const shelter = viewer.entities.add({
          position: Cesium.Cartesian3.fromDegrees(sz.lon, sz.lat),
          point: { pixelSize: 22, color: Cesium.Color.LIME, outlineColor: Cesium.Color.BLACK, outlineWidth: 3, disableDepthTestDistance: Number.POSITIVE_INFINITY },
          label: { 
            text: sz.name, font: "bold 12pt sans-serif", fillColor: Cesium.Color.LIME,
            outlineColor: Cesium.Color.BLACK, outlineWidth: 4, style: Cesium.LabelStyle.FILL_AND_OUTLINE,
            pixelOffset: new Cesium.Cartesian2(0, -30), disableDepthTestDistance: Number.POSITIVE_INFINITY 
          }
        });
        mapEntities.current.solutions.push(shelter);
      });

      // Draw routes connecting Flood Zones to their NEAREST Safe Zone
      const routes = [
        // Route 1: Shivajinagar -> University
        [73.8500, 18.5308, 150, 73.8350, 18.5420, 150, 73.8236, 18.5501, 150], 
        // Route 2: Swargate -> Sassoon Hospital
        [73.8580, 18.5010, 150, 73.8650, 18.5150, 150, 73.8732, 18.5284, 150], 
        // FIX: Route 3: Hadapsar -> Command Hospital (Moves traffic safely West towards Camp)
        [73.9270, 18.5089, 150, 73.9100, 18.5050, 150, 73.8884, 18.5028, 150]
      ];

      routes.forEach(routeCoords => {
        const safeRoute = viewer.entities.add({
          polyline: {
            positions: Cesium.Cartesian3.fromDegreesArrayHeights(routeCoords),
            width: 12, 
            material: new Cesium.PolylineGlowMaterialProperty({ glowPower: 0.5, color: Cesium.Color.CYAN })
          }
        });
        mapEntities.current.solutions.push(safeRoute);
      });
    }

  }, [floodLevel]);

  return <div ref={viewerRef} style={{ width: "100%", height: "100vh" }} />;
}

export default ThreeDMap;