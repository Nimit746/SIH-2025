import io from 'socket.io-client';

// Socket.IO service for real-time drone telemetry
class SocketService {
    constructor() {
        this.socket = null;
        this.isConnected = false;
    }

    connect(url = 'http://localhost:3000') {
        this.socket = io(url, {
            transports: ['websocket'],
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionAttempts: 5,
        });

        this.socket.on('connect', () => {
            console.log('Socket connected');
            this.isConnected = true;
        });

        this.socket.on('disconnect', () => {
            console.log('Socket disconnected');
            this.isConnected = false;
        });

        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.isConnected = false;
        }
    }

    // Subscribe to telemetry updates
    onTelemetryUpdate(callback) {
        if (this.socket) {
            this.socket.on('telemetry', callback);
        }
    }

    // Subscribe to drone status updates
    onDroneStatus(callback) {
        if (this.socket) {
            this.socket.on('drone_status', callback);
        }
    }

    // Send command to drone
    sendCommand(droneId, command) {
        if (this.socket && this.isConnected) {
            this.socket.emit('drone_command', { droneId, command });
        }
    }
}

export default new SocketService();
