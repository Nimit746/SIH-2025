import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    battery: 0,
    temperature: 0,
    humidity: 0,
    position: { latitude: 0, longitude: 0, altitude: 0 },
    speed: 0,
    heading: 0,
    pathPoints: 0,
    lastUpdated: null,
};

const telemetrySlice = createSlice({
    name: 'telemetry',
    initialState,
    reducers: {
        updateTelemetry: (state, action) => {
            return { ...state, ...action.payload, lastUpdated: Date.now() };
        },
        updateBattery: (state, action) => {
            state.battery = action.payload;
            state.lastUpdated = Date.now();
        },
        updatePosition: (state, action) => {
            state.position = action.payload;
            state.lastUpdated = Date.now();
        },
        updateFlightData: (state, action) => {
            state.speed = action.payload.speed || state.speed;
            state.heading = action.payload.heading || state.heading;
            state.pathPoints = action.payload.pathPoints || state.pathPoints;
            state.lastUpdated = Date.now();
        },
        resetTelemetry: () => initialState,
    },
});

export const {
    updateTelemetry,
    updateBattery,
    updatePosition,
    updateFlightData,
    resetTelemetry,
} = telemetrySlice.actions;

export default telemetrySlice.reducer;
