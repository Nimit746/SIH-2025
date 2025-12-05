import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    flights: [],
    selectedFlight: null,
    loading: false,
    error: null,
};

const flightHistorySlice = createSlice({
    name: 'flightHistory',
    initialState,
    reducers: {
        setFlights: (state, action) => {
            state.flights = action.payload;
            state.loading = false;
            state.error = null;
        },
        addFlight: (state, action) => {
            state.flights.unshift(action.payload);
        },
        setSelectedFlight: (state, action) => {
            state.selectedFlight = action.payload;
        },
        updateFlight: (state, action) => {
            const index = state.flights.findIndex(f => f.id === action.payload.id);
            if (index !== -1) {
                state.flights[index] = { ...state.flights[index], ...action.payload };
            }
        },
        deleteFlight: (state, action) => {
            state.flights = state.flights.filter(f => f.id !== action.payload);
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
    setFlights,
    addFlight,
    setSelectedFlight,
    updateFlight,
    deleteFlight,
    setLoading,
    setError,
} = flightHistorySlice.actions;

export default flightHistorySlice.reducer;
