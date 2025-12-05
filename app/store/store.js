import { configureStore } from '@reduxjs/toolkit';
import droneReducer from './slices/droneSlice';
import telemetryReducer from './slices/telemetrySlice';
import flightHistoryReducer from './slices/flightHistorySlice';

export const store = configureStore({
    reducer: {
        drone: droneReducer,
        telemetry: telemetryReducer,
        flightHistory: flightHistoryReducer,
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types for serializable checks
                ignoredActions: ['telemetry/updateTelemetry'],
                // Ignore these paths in the state
                ignoredPaths: ['telemetry.lastUpdated'],
            },
        }),
});

export default store;
