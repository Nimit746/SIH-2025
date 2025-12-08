// Native WebSocket service for real-time drone telemetry
// Compatible with FastAPI WebSocket backend
class SocketService {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.messageHandlers = new Map();
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 1000;
    }

    connect(url = 'ws://localhost:8000/ws/frontend') {
        try {
            this.socket = new WebSocket(url);

            this.socket.onopen = () => {
                console.log('WebSocket connected to backend');
                this.isConnected = true;
                this.reconnectAttempts = 0;

                // Request initial drone status
                this.sendMessage('get_drones', {});
            };

            this.socket.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    this.handleMessage(message);
                } catch (error) {
                    console.error('Error parsing WebSocket message:', error);
                }
            };

            this.socket.onclose = () => {
                console.log('WebSocket disconnected');
                this.isConnected = false;
                this.attemptReconnect(url);
            };

            this.socket.onerror = (error) => {
                console.error('WebSocket error:', error);
            };

            return this.socket;
        } catch (error) {
            console.error('Error creating WebSocket connection:', error);
            this.attemptReconnect(url);
        }
    }

    attemptReconnect(url) {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);

            setTimeout(() => {
                this.connect(url);
            }, this.reconnectDelay * this.reconnectAttempts);
        } else {
            console.error('Max reconnection attempts reached');
        }
    }

    handleMessage(message) {
        const { type, data, timestamp } = message;

        // Call registered handlers for this message type
        if (this.messageHandlers.has(type)) {
            const handlers = this.messageHandlers.get(type);
            handlers.forEach(handler => handler(data, timestamp));
        }

        // Handle specific message types
        switch (type) {
            case 'telemetry':
                // Telemetry update received
                break;
            case 'drone_status':
                // Drone status update received
                break;
            case 'detection':
                // Detection event received
                break;
            case 'command_result':
                // Command result received
                break;
            default:
                console.log('Received message:', type, data);
        }
    }

    sendMessage(type, data) {
        if (this.socket && this.isConnected && this.socket.readyState === WebSocket.OPEN) {
            const message = JSON.stringify({ type, data });
            this.socket.send(message);
        } else {
            console.warn('WebSocket not connected. Cannot send message:', type);
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.close();
            this.socket = null;
            this.isConnected = false;
        }
    }

    // Subscribe to telemetry updates
    onTelemetryUpdate(callback) {
        this.registerHandler('telemetry', callback);
    }

    // Subscribe to drone status updates
    onDroneStatus(callback) {
        this.registerHandler('drone_status', callback);
    }

    // Subscribe to detection events
    onDetection(callback) {
        this.registerHandler('detection', callback);
    }

    // Register a handler for a specific message type
    registerHandler(type, callback) {
        if (!this.messageHandlers.has(type)) {
            this.messageHandlers.set(type, []);
        }
        this.messageHandlers.get(type).push(callback);
    }

    // Unregister a handler
    unregisterHandler(type, callback) {
        if (this.messageHandlers.has(type)) {
            const handlers = this.messageHandlers.get(type);
            const index = handlers.indexOf(callback);
            if (index > -1) {
                handlers.splice(index, 1);
            }
        }
    }

    // Send command to drone
    sendCommand(droneId, command) {
        this.sendMessage('send_command', {
            drone_id: droneId,
            command: command
        });
    }

    // Request telemetry for specific drone
    requestTelemetry(droneId) {
        this.sendMessage('get_telemetry', {
            drone_id: droneId
        });
    }

    // Request all drones status
    requestDrones() {
        this.sendMessage('get_drones', {});
    }
}

export default new SocketService();
