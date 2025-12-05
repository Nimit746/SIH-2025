import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    drones: [],
    activeDrone: null,
    loading: false,
    error: null,
};

const droneSlice = createSlice({
    name: 'drone',
    initialState,
    reducers: {
        setDrones: (state, action) => {
            state.drones = action.payload;
            state.loading = false;
            state.error = null;
        },
        setActiveDrone: (state, action) => {
            state.activeDrone = action.payload;
        },
        addDrone: (state, action) => {
            state.drones.push(action.payload);
        },
        updateDrone: (state, action) => {
            const index = state.drones.findIndex(d => d.id === action.payload.id);
            if (index !== -1) {
                state.drones[index] = { ...state.drones[index], ...action.payload };
            }
        },
        removeDrone: (state, action) => {
            state.drones = state.drones.filter(d => d.id !== action.payload);
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },
    },
});

export const {
    setDrones,
    setActiveDrone,
    addDrone,
    updateDrone,
    removeDrone,
    setLoading,
    setError,
} = droneSlice.actions;

export default droneSlice.reducer;
