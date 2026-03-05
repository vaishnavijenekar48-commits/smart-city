import { useState, useEffect } from 'react';

export function useWeatherData() {
    const [weather, setWeather] = useState({
        temperature: 28.5,
        rain: 2.1,
        humidity: 65,
        windSpeed: 14,
        icon: '🌤️',
        suggestedRainfall: 20,
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setWeather((prev) => {
                const tempChange = (Math.random() - 0.5) * 0.4;
                const rainChange = Math.random() > 0.7 ? Math.random() * 1.5 : -Math.random() * 0.2;
                return {
                    ...prev,
                    temperature: +(prev.temperature + tempChange).toFixed(1),
                    rain: Math.max(0, +(prev.rain + rainChange).toFixed(1)),
                    humidity: Math.floor(Math.min(100, Math.max(0, prev.humidity + (Math.random() - 0.5) * 3))),
                };
            });
        }, 4000); // 4 seconds ping
        return () => clearInterval(interval);
    }, []);

    return { weather };
}
