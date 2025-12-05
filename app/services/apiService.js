import axios from 'axios';

// Base API URL - update this based on your backend
const BASE_URL = 'http://localhost:3000/api';

class ApiService {
    constructor() {
        this.axiosInstance = axios.create({
            baseURL: BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    // Drone APIs
    async getDrones() {
        try {
            const response = await this.axiosInstance.get('/drones');
            return response.data;
        } catch (error) {
            console.error('Error fetching drones:', error);
            throw error;
        }
    }

    async getDroneById(droneId) {
        try {
            const response = await this.axiosInstance.get(`/drones/${droneId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching drone:', error);
            throw error;
        }
    }

    // Flight History APIs
    async getFlightHistory() {
        try {
            const response = await this.axiosInstance.get('/flights');
            return response.data;
        } catch (error) {
            console.error('Error fetching flight history:', error);
            throw error;
        }
    }

    async getFlightById(flightId) {
        try {
            const response = await this.axiosInstance.get(`/flights/${flightId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching flight:', error);
            throw error;
        }
    }

    // Telemetry APIs
    async getTelemetry(droneId) {
        try {
            const response = await this.axiosInstance.get(`/telemetry/${droneId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching telemetry:', error);
            throw error;
        }
    }
}

export default new ApiService();
