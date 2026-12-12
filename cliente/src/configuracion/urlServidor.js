// Dirección del servidor (Coolify). En desarrollo queda vacía y Vite redirige /api y /socket.io.
export const URL_SERVIDOR = (import.meta.env.VITE_URL_SERVIDOR ?? '').replace(/\/+$/, '');
