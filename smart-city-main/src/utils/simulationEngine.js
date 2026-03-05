import { cellToBoundary, latLngToCell, gridDisk, cellToLatLng } from 'h3-js';

const CENTER_LAT = 18.57;
const CENTER_LNG = 73.82;

export function runSimulation({ rainfall, traffic, drainage, population, road, climate }) {
    const floodRiskBase = Math.max(0, (rainfall - drainage * 0.4) / 100);
    const trafficRiskBase = traffic / 100;

    const result = {
        stats: {
            alertLevel: rainfall > 80 ? 'CRITICAL' : rainfall > 50 ? 'WARNING' : 'NORMAL',
            floodLevel: (floodRiskBase * 10).toFixed(1) + 'm',
            totalPop: population + 'k',
            riskScore: Math.min(100, Math.floor(((floodRiskBase * 0.7) + (trafficRiskBase * 0.3)) * 100)),
        },
        hexData: [],
        sensors: [
            { id: 'S1', label: 'River Water Level', value: (rainfall * 0.12).toFixed(1) + 'm', alert: rainfall > 60 },
            { id: 'S2', label: 'Drainage Flow', value: drainage + ' %', alert: drainage < 40 },
            { id: 'S3', label: 'Congestion Index', value: (trafficRiskBase * 10).toFixed(1), alert: traffic > 75 }
        ],
        suggestions: [
            rainfall > 60 ? 'Deploy mobile water pumps near Mutha river banks.' : 'Storm water drains operating optimally.',
            traffic > 75 ? 'Reroute traffic from Shivajinagar to arterial roads.' : 'Traffic flowing normally across zones.',
        ],
        showEvacuation: rainfall > 85
    };

    const baseRes = 8;
    const centerHex = latLngToCell(CENTER_LAT, CENTER_LNG, baseRes);
    const hexRadii = 15; // Number of rings around center to perfectly cover PMC & PCMC

    const allHexes = gridDisk(centerHex, hexRadii);

    for (const h3Index of allHexes) {
        const [lat, lng] = cellToLatLng(h3Index);

        const dist = Math.sqrt((lat - CENTER_LAT) ** 2 + (lng - CENTER_LNG) ** 2);
        const maxDist = 0.18; // approx max dist for hex radii 15
        const elevationRisk = Math.max(0, 1 - (dist / maxDist));

        const floodRisk = Math.max(0, Math.min(1, floodRiskBase * elevationRisk * (0.5 + Math.random() * 1.0)));
        const trfRisk = Math.max(0, Math.min(1, trafficRiskBase * (0.6 + Math.random() * 0.8) * (1 - dist / maxDist)));

        result.hexData.push({
            index: h3Index,
            polygon: cellToBoundary(h3Index, true),
            center: [lng, lat],
            floodRisk,
            trafficRisk: trfRisk,
            combinedRisk: Math.min(1, (floodRisk * 0.6) + (trfRisk * 0.4))
        });
    }

    return result;
}
