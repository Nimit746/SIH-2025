import axios from 'axios';

// Base API URL - configured for FastAPI backend
const BASE_URL = 'http://localhost:8000/api';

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
            // Backend uses /drone/{id} not /drones/{id}
            const response = await this.axiosInstance.get(`/drone/${droneId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching drone:', error);
            throw error;
        }
    }

    // Telemetry APIs
    async getTelemetry(droneId, limit = 100) {
        try {
            const response = await this.axiosInstance.get(`/telemetry/${droneId}`, {
                params: { limit }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching telemetry:', error);
            throw error;
        }
    }

    // Flight Path API
    async getFlightPath(droneId, limit = 100) {
        try {
            const response = await this.axiosInstance.get(`/flight_path/${droneId}`, {
                params: { limit }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching flight path:', error);
            throw error;
        }
    }

    // Detections API
    async getDetections(filters = {}) {
        try {
            const response = await this.axiosInstance.get('/detections', {
                params: filters
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching detections:', error);
            throw error;
        }
    }

    // Missions API
    async getMissions(filters = {}) {
        try {
            const response = await this.axiosInstance.get('/missions', {
                params: filters
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching missions:', error);
            throw error;
        }
    }

    async getMissionById(missionId) {
        try {
            const response = await this.axiosInstance.get(`/mission/${missionId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching mission:', error);
            throw error;
        }
    }

    async createMission(missionData) {
        try {
            const response = await this.axiosInstance.post('/mission', missionData);
            return response.data;
        } catch (error) {
            console.error('Error creating mission:', error);
            throw error;
        }
    }

    // Map APIs
    async getMapTiles(bounds = {}) {
        try {
            const response = await this.axiosInstance.get('/map/tiles', {
                params: bounds
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching map tiles:', error);
            throw error;
        }
    }

    async getMapCoverage(droneId = null) {
        try {
            const params = droneId ? { drone_id: droneId } : {};
            const response = await this.axiosInstance.get('/map/coverage', { params });
            return response.data;
        } catch (error) {
            console.error('Error fetching map coverage:', error);
            throw error;
        }
    }

    async getAreaMap(latitude, longitude, radius = 1000) {
        try {
            const response = await this.axiosInstance.get('/map/area', {
                params: { latitude, longitude, radius }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching area map:', error);
            throw error;
        }
    }

    // Alerts API
    async getAlerts(filters = {}) {
        try {
            const response = await this.axiosInstance.get('/alerts', {
                params: filters
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching alerts:', error);
            throw error;
        }
    }
}

export default new ApiService();
