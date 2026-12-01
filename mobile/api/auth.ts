import * as SecureStore from 'expo-secure-store';

import {
  ErrorAPI,
  solicitarAPI,
} from './cliente';

// ==========================================
// COLMENARES TRES PINOS
// AUTENTICACION MOVIL CON SESION PERSISTENTE
// ==========================================

const CLAVE_SESION = 'colmenares_tres_pinos_sesion_v1';
const UMBRAL_RENOVACION_MS = 2 * 60 * 1000;

// En iOS, las credenciales quedan disponibles solo con el dispositivo
// desbloqueado y no se migran a otro dispositivo mediante una restauracion.
// Android usa el almacenamiento cifrado respaldado por Android Keystore.
const OPCIONES_SECURE_STORE: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export type UsuarioMovil = {
  id: number;
  nombre: string;
  email: string;
  rol: string;
};

export type SesionMovil = {
  accessToken: string;
  expiraEn: number;
  usuario: UsuarioMovil;
  mantenerSesion?: boolean;
  refreshToken?: string;
  refreshExpiraEn?: number;
};

type RespuestaLogin = {
  access_token: string;
  token_type: string;
  expira_en: number;
  usuario: UsuarioMovil;
  refresh_token?: string | null;
  refresh_expira_en?: number | null;
};

type RespuestaRenovacion = {
  access_token: string;
  token_type: string;
  expira_en: number;
  usuario: UsuarioMovil;
};

const ROLES_PERMITIDOS = ['ADMIN', 'APICULTOR'];

function usuarioValido(valor: unknown): valor is UsuarioMovil {
  if (!valor || typeof valor !== 'object') return false;
  const usuario = valor as Partial<UsuarioMovil>;
  return (
    typeof usuario.id === 'number' &&
    Number.isSafeInteger(usuario.id) &&
    usuario.id > 0 &&
    typeof usuario.nombre === 'string' &&
    usuario.nombre.trim().length > 0 &&
    typeof usuario.email === 'string' &&
    usuario.email.trim().length > 0 &&
    typeof usuario.rol === 'string' &&
    ROLES_PERMITIDOS.includes(usuario.rol)
  );
}

export function tokenVigente(sesion: SesionMovil): boolean {
  return (
    Number.isFinite(sesion.expiraEn) &&
    Date.now() < sesion.expiraEn - 30000
  );
}

export function sesionPuedeMantenerseOffline(
  sesion: SesionMovil
): boolean {
  return (
    sesion.mantenerSesion === true &&
    typeof sesion.refreshToken === 'string' &&
    sesion.refreshToken.length > 0 &&
    typeof sesion.refreshExpiraEn === 'number' &&
    Number.isFinite(sesion.refreshExpiraEn) &&
    Date.now() < sesion.refreshExpiraEn - 30000
  );
}

// Serializa lecturas, escrituras y borrados de SecureStore. Esto evita que
// una renovacion iniciada antes del logout vuelva a escribir una sesion vieja.
let revisionSesion = 0;
let colaPersistenciaSesion: Promise<void> = Promise.resolve();

function encolarPersistencia<T>(operacion: () => Promise<T>): Promise<T> {
  const siguiente = colaPersistenciaSesion.then(operacion, operacion);
  colaPersistenciaSesion = siguiente.then(
    () => undefined,
    () => undefined
  );
  return siguiente;
}

async function guardarSesion(
  sesion: SesionMovil,
  revisionEsperada: number,
  refreshEsperado?: string
): Promise<boolean> {
  return encolarPersistencia(async () => {
    if (revisionEsperada !== revisionSesion) return false;

    // Una renovacion solo puede reemplazar exactamente la sesion que la inicio.
    if (refreshEsperado !== undefined) {
      const textoActual = await SecureStore.getItemAsync(
        CLAVE_SESION,
        OPCIONES_SECURE_STORE
      );
      if (!textoActual) return false;

      try {
        const actual = JSON.parse(textoActual) as Partial<SesionMovil>;
        if (
          actual.refreshToken !== refreshEsperado ||
          actual.usuario?.id !== sesion.usuario.id
        ) {
          return false;
        }
      } catch {
        return false;
      }
    }

    if (revisionEsperada !== revisionSesion) return false;

    await SecureStore.setItemAsync(
      CLAVE_SESION,
      JSON.stringify(sesion),
      OPCIONES_SECURE_STORE
    );
    return true;
  });
}

async function eliminarSesionSiCorresponde(
  revisionEsperada: number
): Promise<void> {
  await encolarPersistencia(async () => {
    if (revisionEsperada !== revisionSesion) return;
    await SecureStore.deleteItemAsync(
      CLAVE_SESION,
      OPCIONES_SECURE_STORE
    );
  });
}

// Evita que varias pantallas renueven simultaneamente el mismo token.
const renovacionesEnCurso = new Map<string, Promise<SesionMovil>>();

export async function renovarSesion(
  sesion: SesionMovil
): Promise<SesionMovil> {
  if (!sesionPuedeMantenerseOffline(sesion)) {
    throw new ErrorAPI(401, 'La sesión persistente venció. Inicia sesión nuevamente.');
  }

  const refreshToken = sesion.refreshToken!;
  const revisionAlIniciar = revisionSesion;
  const claveRenovacion = `${sesion.usuario.id}:${refreshToken}`;
  const existente = renovacionesEnCurso.get(claveRenovacion);
  if (existente) return existente;

  const solicitud = (async (): Promise<SesionMovil> => {
    const respuesta = await solicitarAPI<RespuestaRenovacion>(
      '/auth/refresh',
      {
        method: 'POST',
        body: { refresh_token: refreshToken },
      }
    );

    if (
      !respuesta ||
      typeof respuesta.access_token !== 'string' ||
      respuesta.access_token.length === 0 ||
      respuesta.token_type?.toLowerCase() !== 'bearer' ||
      !Number.isSafeInteger(respuesta.expira_en) ||
      respuesta.expira_en <= 0 ||
      !usuarioValido(respuesta.usuario) ||
      respuesta.usuario.id !== sesion.usuario.id
    ) {
      throw new ErrorAPI(0, 'El servidor devolvió una respuesta de renovación inválida.');
    }

    const renovada: SesionMovil = {
      ...sesion,
      accessToken: respuesta.access_token,
      expiraEn: Date.now() + respuesta.expira_en * 1000,
      usuario: respuesta.usuario,
    };

    const guardada = await guardarSesion(
      renovada,
      revisionAlIniciar,
      refreshToken
    );

    if (!guardada) {
      throw new ErrorAPI(0, 'La sesión cambió mientras se renovaba. Inicia sesión nuevamente.');
    }

    return renovada;
  })();

  renovacionesEnCurso.set(claveRenovacion, solicitud);
  try {
    return await solicitud;
  } finally {
    if (renovacionesEnCurso.get(claveRenovacion) === solicitud) {
      renovacionesEnCurso.delete(claveRenovacion);
    }
  }
}

// ==========================================
// INICIAR SESION
// POST /auth/token
// ==========================================

export async function iniciarSesion(
  correoIngresado: string,
  password: string,
  mantenerSesion: boolean = true
): Promise<SesionMovil> {
  const email = correoIngresado.trim().toLowerCase();

  if (
    email.length < 5 ||
    email.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    throw new Error('Ingresa un correo electrónico válido.');
  }

  if (password.length < 8 || password.length > 128) {
    throw new Error('La contraseña debe tener entre 8 y 128 caracteres.');
  }

  // Invalida renovaciones pendientes y evita conservar la sesion anterior
  // si el usuario intenta entrar con otra cuenta en el mismo dispositivo.
  const revisionInicio = ++revisionSesion;
  renovacionesEnCurso.clear();
  await eliminarSesionSiCorresponde(revisionInicio);

  let respuesta: RespuestaLogin;
  try {
    respuesta = await solicitarAPI<RespuestaLogin>('/auth/token', {
      method: 'POST',
      body: { email, password, mantener_sesion: mantenerSesion },
    });
  } catch (error) {
    if (error instanceof ErrorAPI && error.estado === 404) {
      throw new Error('El backend todavía no tiene disponible la autenticación persistente. Debe actualizarse FastAPI.');
    }
    throw error;
  }

  if (
    !respuesta ||
    typeof respuesta.access_token !== 'string' ||
    respuesta.access_token.length === 0 ||
    respuesta.token_type?.toLowerCase() !== 'bearer' ||
    !Number.isSafeInteger(respuesta.expira_en) ||
    respuesta.expira_en <= 0 ||
    !usuarioValido(respuesta.usuario)
  ) {
    throw new Error('El servidor devolvió una respuesta de autenticación inválida.');
  }

  if (
    mantenerSesion &&
    (
      typeof respuesta.refresh_token !== 'string' ||
      respuesta.refresh_token.length === 0 ||
      !Number.isSafeInteger(respuesta.refresh_expira_en) ||
      (respuesta.refresh_expira_en ?? 0) <= 0
    )
  ) {
    throw new Error('El backend no entregó el token para mantener la sesión. Actualiza el servidor e inténtalo nuevamente.');
  }

  const sesion: SesionMovil = {
    accessToken: respuesta.access_token,
    expiraEn: Date.now() + respuesta.expira_en * 1000,
    usuario: respuesta.usuario,
    mantenerSesion,
    refreshToken: mantenerSesion ? respuesta.refresh_token! : undefined,
    refreshExpiraEn: mantenerSesion
      ? Date.now() + respuesta.refresh_expira_en! * 1000
      : undefined,
  };

  const guardada = await guardarSesion(sesion, revisionInicio);
  if (!guardada) {
    throw new Error('El inicio de sesión fue cancelado porque cambió la sesión del dispositivo.');
  }

  return sesion;
}

// ==========================================
// RECUPERAR SESION GUARDADA Y RENOVARLA
// ==========================================

export async function leerSesionGuardada(): Promise<SesionMovil | null> {
  const revisionLectura = revisionSesion;
  const texto = await encolarPersistencia(() =>
    SecureStore.getItemAsync(CLAVE_SESION, OPCIONES_SECURE_STORE)
  );

  if (revisionLectura !== revisionSesion || !texto) return null;

  let sesion: SesionMovil;
  try {
    const datos: unknown = JSON.parse(texto);
    if (!datos || typeof datos !== 'object') {
      await eliminarSesionSiCorresponde(revisionLectura);
      return null;
    }

    const parcial = datos as Partial<SesionMovil>;
    if (
      typeof parcial.accessToken !== 'string' ||
      !parcial.accessToken ||
      typeof parcial.expiraEn !== 'number' ||
      !Number.isFinite(parcial.expiraEn) ||
      !usuarioValido(parcial.usuario)
    ) {
      await eliminarSesionSiCorresponde(revisionLectura);
      return null;
    }

    sesion = parcial as SesionMovil;
  } catch {
    await eliminarSesionSiCorresponde(revisionLectura);
    return null;
  }

  if (revisionLectura !== revisionSesion) return null;

  if (sesion.mantenerSesion === true) {
    if (!sesionPuedeMantenerseOffline(sesion)) {
      await eliminarSesionSiCorresponde(revisionLectura);
      return null;
    }

    if (sesion.expiraEn <= Date.now() + UMBRAL_RENOVACION_MS) {
      try {
        return await renovarSesion(sesion);
      } catch (error) {
        if (revisionLectura !== revisionSesion) return null;

        if (error instanceof ErrorAPI && (error.estado === 401 || error.estado === 403)) {
          await eliminarSesionSiCorresponde(revisionLectura);
          return null;
        }
        // Si no hay red o el servidor está temporalmente indisponible,
        // se conserva la sesión para seguir trabajando con SQLite.
        return sesion;
      }
    }
  }

  return revisionLectura === revisionSesion ? sesion : null;
}

// ==========================================
// VERIFICAR USUARIO CON FASTAPI
// GET /auth/me
// ==========================================

export async function verificarUsuario(sesion: SesionMovil): Promise<void> {
  if (!tokenVigente(sesion)) {
    throw new ErrorAPI(401, 'El token ha vencido.');
  }

  const usuario = await solicitarAPI<UsuarioMovil>('/auth/me', {
    token: sesion.accessToken,
  });

  if (!usuarioValido(usuario) || usuario.id !== sesion.usuario.id) {
    throw new ErrorAPI(401, 'La identidad de la sesión no coincide.');
  }
}

// ==========================================
// COMPROBAR DISPONIBILIDAD DE FASTAPI
// ==========================================

export async function comprobarServidor(): Promise<boolean> {
  try {
    const resultado = await solicitarAPI<{ status: string }>('/health');
    return resultado.status === 'ok';
  } catch {
    return false;
  }
}

// ==========================================
// CERRAR SESION EN ESTE DISPOSITIVO
// ==========================================

export async function salirDeEsteDispositivo(): Promise<void> {
  // La revision cambia ANTES de borrar SecureStore. Cualquier refresh o login
  // iniciado con la revision anterior queda impedido de volver a guardar tokens.
  revisionSesion += 1;
  renovacionesEnCurso.clear();
  await eliminarSesionSiCorresponde(revisionSesion);
  // Los registros SQLite se conservan para mantener el trabajo offline.
}
