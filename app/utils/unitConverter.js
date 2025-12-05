// Unit conversion utilities for Metric and Imperial systems

export const UNIT_SYSTEMS = {
    METRIC: 'Metric',
    IMPERIAL: 'Imperial',
};

// Convert altitude/height
export const convertAltitude = (meters, system = UNIT_SYSTEMS.METRIC) => {
    if (system === UNIT_SYSTEMS.IMPERIAL) {
        const feet = meters * 3.28084;
        return {
            value: feet.toFixed(0),
            unit: 'ft',
        };
    }
    return {
        value: meters.toFixed(0),
        unit: 'm',
    };
};

// Convert speed
export const convertSpeed = (metersPerSecond, system = UNIT_SYSTEMS.METRIC) => {
    if (system === UNIT_SYSTEMS.IMPERIAL) {
        const mph = metersPerSecond * 2.23694;
        return {
            value: mph.toFixed(1),
            unit: 'mph',
        };
    }
    return {
        value: metersPerSecond.toFixed(1),
        unit: 'm/s',
    };
};

// Convert temperature
export const convertTemperature = (celsius, system = UNIT_SYSTEMS.METRIC) => {
    if (system === UNIT_SYSTEMS.IMPERIAL) {
        const fahrenheit = (celsius * 9 / 5) + 32;
        return {
            value: fahrenheit.toFixed(1),
            unit: '°F',
        };
    }
    return {
        value: celsius.toFixed(1),
        unit: '°C',
    };
};

// Format distance
export const convertDistance = (meters, system = UNIT_SYSTEMS.METRIC) => {
    if (system === UNIT_SYSTEMS.IMPERIAL) {
        const miles = meters / 1609.34;
        if (miles < 1) {
            const feet = meters * 3.28084;
            return {
                value: feet.toFixed(0),
                unit: 'ft',
            };
        }
        return {
            value: miles.toFixed(2),
            unit: 'mi',
        };
    }
    if (meters < 1000) {
        return {
            value: meters.toFixed(0),
            unit: 'm',
        };
    }
    const km = meters / 1000;
    return {
        value: km.toFixed(2),
        unit: 'km',
    };
};

// Format value with unit
export const formatWithUnit = (conversionResult) => {
    if (!conversionResult || conversionResult.value === null) {
        return 'N/A';
    }
    return `${conversionResult.value} ${conversionResult.unit}`;
};
