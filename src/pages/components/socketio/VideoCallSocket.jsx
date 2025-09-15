import { io } from "socket.io-client";

let socket;

const getSocket = () => {
    if (!socket) {
        const url = import.meta.env.VITE_API_SOCKET_URL || import.meta.env.VITE_API_BASE_URL;
        // Ensure we connect to the backend origin with credentials
        socket = io(url, {
            withCredentials: true,
            transports: ["websocket", "polling"],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });
    }
    return socket;
}

const setSocket = () => {
    socket = null;
}

export default {
    getSocket, setSocket
}