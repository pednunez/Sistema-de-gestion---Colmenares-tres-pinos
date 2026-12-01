/**
 * Colmenares Tres Pinos
 * Configuracion de conexion con FastAPI.
 */

const urlConfigurada = process.env.EXPO_PUBLIC_API_URL?.trim();

if (!urlConfigurada) {
  throw new Error('Falta configurar EXPO_PUBLIC_API_URL');
}

let urlAnalizada: URL;
try {
  urlAnalizada = new URL(urlConfigurada);
} catch {
  throw new Error('EXPO_PUBLIC_API_URL no contiene una URL válida.');
}

if (urlAnalizada.protocol !== 'https:' && urlAnalizada.protocol !== 'http:') {
  throw new Error('La API debe utilizar HTTP o HTTPS.');
}

if (urlAnalizada.username || urlAnalizada.password) {
  throw new Error('EXPO_PUBLIC_API_URL no debe contener credenciales.');
}

// HTTP se permite únicamente durante desarrollo local. Toda compilación
// de producción debe comunicarse con FastAPI mediante HTTPS.
if (!__DEV__ && urlAnalizada.protocol !== 'https:') {
  throw new Error('La API debe utilizar HTTPS en producción.');
}

export const API_BASE_URL = urlAnalizada.toString().replace(/\/+$/, '');
export const API_TIMEOUT_MS = 12000;
