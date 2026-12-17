import { io } from 'socket.io-client';
let socket;
export function getSocket() {
  if (!socket) socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
    autoConnect: false, auth: { token: localStorage.getItem('skillforge_token') }
  });
  socket.auth = { token: localStorage.getItem('skillforge_token') };
  if (!socket.connected) socket.connect();
  return socket;
}
export function disconnectSocket() { if (socket?.connected) socket.disconnect(); socket = undefined; }
