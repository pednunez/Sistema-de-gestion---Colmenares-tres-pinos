# Sistema de Gestión — Colmenares Tres Pinos

<div align="center">

<img src="frontend/public/marca/tres-pinos-logo.svg" alt="Colmenares Tres Pinos" width="150" />

### Plataforma web y móvil para el control operativo y la trazabilidad apícola

[![Sitio web](https://img.shields.io/badge/Sitio_web-colmenarestrespinos.tech-F2B705?style=for-the-badge&logo=googlechrome&logoColor=black)](https://colmenarestrespinos.tech)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python_3.12-3776AB?style=flat-square&logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Caddy](https://img.shields.io/badge/Caddy-1F88C0?style=flat-square&logo=caddy&logoColor=white)

**Proyecto Capstone APT122 · Ingeniería en Informática · DUOC UC, sede Melipilla · 2026**

</div>

---

## Índice

- [Acerca del proyecto](#acerca-del-proyecto)
- [Problema y solución](#problema-y-solución)
- [Funcionalidades](#funcionalidades)
- [Roles de usuario](#roles-de-usuario)
- [Metodología](#metodología)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Inicio local](#inicio-local)
- [Variables de entorno](#variables-de-entorno)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Seguridad](#seguridad)
- [Documentación y evidencias](#documentación-y-evidencias)
- [Equipo](#equipo)

---

## Acerca del proyecto

**Sistema de Gestión — Colmenares Tres Pinos** es una plataforma web y móvil desarrollada para apoyar la gestión operativa de la empresa apícola Colmenares Tres Pinos.

Centraliza la información de apiarios, colmenas, inspecciones, tratamientos, transferencias de marcos e inventario. Cada registro contribuye a mantener la trazabilidad y el historial de las colmenas de los apiarios **Mandinga, Culiprán y Popeta**.

## Problema y solución

| Antes | Con el sistema |
|---|---|
| La información de aproximadamente 400–450 colmenas se registraba manualmente en los cajones. El historial y el seguimiento dependían de anotaciones en terreno. | Los códigos QR permiten identificar las colmenas. La aplicación móvil permite registrar información en terreno y trabajar sin conexión; al recuperar conectividad, sincroniza los registros con la plataforma. |

> **Diseño para terreno:** la experiencia prioriza pantallas simples y flujos claros para facilitar el uso durante las labores apícolas.

## Funcionalidades

### Plataforma web

| Módulo | Descripción |
|---|---|
| Panel de control | Resumen general y por apiario, con alertas de colmenas que requieren atención. |
| Apiarios y colmenas | Registro, edición, consulta, creación por lote y paginación. |
| Códigos QR | Generación e impresión de identificadores para las colmenas. |
| Inspecciones | Registro del estado general, los marcos y observaciones. |
| Por revisar | Consulta de colmenas pendientes de inspección. |
| Grupos y revisiones | Organización de inspecciones por grupos de colmenas. |
| Tratamientos | Registro de tratamientos aplicados por colmena. |
| Transferencias | Transferencia de marcos entre colmenas y control de capacidad. |
| Historial | Línea de tiempo de eventos asociados a cada colmena. |
| Inventario | Existencias, movimientos, niveles mínimos y retiro de materiales. |
| Reportes | Generación de reportes exportables a PDF y Excel. |
| Usuarios | Gestión de cuentas, roles y recuperación de contraseña por correo. |
| Auditoría | Registro consultable de acciones y cambios. |

### Aplicación móvil

- Escaneo de códigos QR con la cámara (`expo-camera`).
- Registro sin conexión mediante base de datos local (`expo-sqlite`).
- Sincronización de inspecciones y tratamientos con control de duplicados.
- Detección de conectividad (`@react-native-community/netinfo`).
- Almacenamiento seguro de sesión (`expo-secure-store`).
- Tutorial integrado para nuevos usuarios.

## Roles de usuario

| Rol | Uso principal | Permisos generales |
|---|---|---|
| **ADMIN** | Administración de la empresa y del sistema. | Acceso a usuarios, auditoría, reportes, inventario y configuración. |
| **APICULTOR** | Trabajo y registro de actividades en terreno. | Inspecciones, tratamientos y transferencias según permisos asignados. |

## Metodología

El proyecto se gestionó con **Scrum** en cinco sprints de dos semanas, entre el 24-09 y el 02-12-2026, después de una Fase 1 de definición de requerimientos y arquitectura.

| Elemento | Cómo se aplicó |
|---|---|
| Roles | Product Owner: Pedro Núñez · Scrum Master: José Ballesteros · Equipo de desarrollo: Pedro Núñez, José Ballesteros y Yarek Larraguibel · Stakeholder: Carlos Vicente Núñez Bustos (Colmenares Tres Pinos) |
| Ceremonias | Sprint Planning, seguimiento semanal, Sprint Review con el cliente y Retrospectiva en cada sprint |
| Artefactos | Product Backlog priorizado, Sprint Backlog, Definición de Terminado y de Listo, actas de Sprint Review y retrospectivas |
| Herramientas | Tablero de Notion por sprint; GitHub con commits convencionales que llevan el ID de la tarea (por ejemplo, `S5-T11`) |
| Calidad | Pruebas automatizadas en backend y frontend, regresión antes de cada entrega y prueba de aceptación con el cliente |

| Sprint | Fechas | Objetivo |
|---|---|---|
| 1 | 24-09 al 07-10 | Acceso por rol, usuarios, apiarios, colmenas y auditoría |
| 2 | 08-10 al 21-10 | Inspección con marcos y transferencias, tratamientos y stock |
| 3 | 22-10 al 04-11 | Reglas de marcos, historial, QR y prueba en terreno con el cliente |
| 4 | 05-11 al 18-11 | Dashboard, alertas, reportes, auditoría, app integrada y producción |
| 5 | 19-11 al 02-12 | Regresión, manuales, capacitación y prueba de aceptación (aprobada el 27-11-2026) |

Los artefactos de cada sprint están en [`Fase 2/Evidencias Grupales/02_Gestion_Scrum`](Fase%202/Evidencias%20Grupales/02_Gestion_Scrum).

## Arquitectura

La solución utiliza una API REST compartida por la plataforma web y la aplicación móvil. La app puede almacenar información localmente mientras no hay conexión y sincronizarla posteriormente.

```mermaid
flowchart TD
    subgraph Clientes
        WEB["Web<br/>React + Vite"]
        APP["Móvil<br/>Expo + React Native<br/>SQLite y cola de sincronización"]
    end

    subgraph Infraestructura["Servidor en contenedores"]
        PROXY["Caddy<br/>HTTPS y proxy inverso"]
        FRONT["Nginx<br/>Frontend web"]
        API["FastAPI<br/>API REST"]
    end

    DB[("PostgreSQL")]

    WEB -->|HTTPS| PROXY
    APP -->|HTTPS y token| PROXY
    PROXY --> FRONT
    PROXY --> API
    API -->|SQLAlchemy y Psycopg| DB
```

| Componente | Responsabilidad |
|---|---|
| Web y móvil | Administración, consulta y operación en terreno. |
| Caddy | Terminación HTTPS y enrutamiento de solicitudes. |
| Nginx | Entrega de los archivos de la aplicación web. |
| FastAPI | Endpoints, validación, reglas de negocio y control de acceso. |
| PostgreSQL | Persistencia relacional mediante SQLAlchemy y migraciones Alembic. |

## Tecnologías

| Área | Tecnologías |
|---|---|
| Web | React 19, Vite, Tailwind CSS 4, Lucide. |
| Móvil | Expo, React Native, TypeScript, expo-sqlite, expo-secure-store. |
| Backend | Python 3.12, FastAPI, Uvicorn, Pydantic. |
| Datos | PostgreSQL, SQLAlchemy 2, Psycopg 3, Alembic. |
| Autenticación | PyJWT, Argon2 (pwdlib), cookies de sesión y tokens Bearer. |
| Reportes y QR | ReportLab, openpyxl, qrcode, Pillow. |
| Infraestructura | Docker Compose, Caddy, Nginx. |
| Calidad | unittest, Vitest, Testing Library, Playwright, ESLint. |

## Estructura del repositorio

```text
.
├── backend/                 # API REST, modelos, servicios, migraciones y pruebas
├── frontend/                # Aplicación web React + Vite
├── mobile/                  # Aplicación Expo / React Native
├── docs/                    # Contrato de la API para la app móvil
├── Fase 1/
│   ├── Evidencias Grupales/        # Requerimientos, historias, arquitectura inicial, backlog, Gantt, RACI, EDT
│   └── Evidencias Individuales/
├── Fase 2/
│   ├── Evidencias Grupales/        # Informe de avance, artefactos Scrum e Informe Final
│   ├── Evidencias Individuales/    # Diarios 2.1, informes y autoevaluaciones de cada integrante
│   └── Evidencias Proyecto/
│       ├── Evidencias de documentacion/      # Arquitectura, pruebas, despliegue, manuales y capacitación
│       ├── Evidencias de sistema aplicacion/ # Sistema publicado, capturas y guía del código
│       └── Evidencias de base de datos/      # Modelo entidad-relación, migraciones y respaldo
├── compose.yaml
├── compose.caddy.yaml
└── Caddyfile
```

## Inicio local

### Requisitos

- Git.
- Python 3.12.
- Node.js 20 o superior.
- PostgreSQL.
- Expo Go si se desea ejecutar la aplicación móvil en un teléfono.

### Obtener el código

```bash
git clone https://github.com/pednunez/Sistema-de-gestion---Colmenares-tres-pinos.git
cd Sistema-de-gestion---Colmenares-tres-pinos
```

### Backend

```bash
cd backend
python -m venv .venv

# Windows PowerShell
.venv\Scripts\Activate.ps1

# Linux o macOS
source .venv/bin/activate

pip install -r requirements.txt
# Crear backend/.env a partir de backend/.env.example y completar sus valores
alembic upgrade head
uvicorn app.main:app --reload
```

API: `http://localhost:8000` · Swagger: `http://localhost:8000/docs`

### Frontend web

En otra terminal, desde la raíz del repositorio:

```bash
cd frontend
npm install
# Crear frontend/.env a partir de frontend/.env.example
npm run dev
```

Web: `http://localhost:5173`

### Aplicación móvil

En otra terminal:

```bash
cd mobile
npm install
# Crear mobile/.env a partir de mobile/.env.example
npx expo start
```

Configura `EXPO_PUBLIC_API_URL` con una dirección accesible desde el teléfono. En una red local, el teléfono y el computador deben compartir la misma Wi-Fi y el backend debe aceptar conexiones de la red local. Consulta [`docs/API_MOVIL.md`](docs/API_MOVIL.md) si está disponible en esta rama.

## Variables de entorno

Usa los archivos `.env.example` de cada componente como referencia y completa los valores en archivos `.env` locales.

| Archivo | Variables representativas | Propósito |
|---|---|---|
| `backend/.env` | `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME` | Conexión a PostgreSQL. |
| `backend/.env` | `JWT_SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES` | Firma y duración de tokens. |
| `backend/.env` | `SMTP_*`, `PASSWORD_RESET_FRONTEND_URL` | Recuperación de contraseña por correo. |
| `backend/.env` | `SESSION_COOKIE_SECURE`, `CORS_ORIGINS`, `FRONTEND_URL` | Cookies, orígenes permitidos y URL de la plataforma. |
| `frontend/.env` | `VITE_API_URL` | Dirección de la API usada por la web. |
| `mobile/.env` | `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_ENABLE_SYNC` | Dirección de la API y sincronización móvil. |

> No subas archivos `.env` ni credenciales al repositorio. Deben permanecer excluidos mediante `.gitignore`.

## Pruebas

### Backend

Desde la raíz del repositorio:

```bash
python backend/tests/run_isolated.py
```

Para ejecutar un archivo específico:

```bash
python backend/tests/run_isolated.py test_reportes.py
```

### Frontend

Desde la carpeta `frontend`:

```bash
npm test
npm run test:e2e
npm run lint
```

## Despliegue

La aplicación se ejecuta mediante Docker Compose detrás de Caddy, que administra HTTPS y enruta el tráfico al frontend y a la API.

| Dirección | Servicio |
|---|---|
| [colmenarestrespinos.tech](https://colmenarestrespinos.tech) | Plataforma web. |
| `api.colmenarestrespinos.tech` | API REST. |
| `pruebas.colmenarestrespinos.tech` | Entorno de pruebas, si está habilitado. |

Comando de referencia para iniciar los servicios:

```bash
docker compose -f compose.yaml -f compose.caddy.yaml up -d
```

## Seguridad

El sistema incorpora medidas de seguridad en sus componentes:

- Contraseñas protegidas con hash Argon2.
- Autenticación web mediante cookie de sesión y protección CSRF.
- Autenticación móvil mediante token Bearer.
- Control de acceso por roles en los endpoints.
- Separación de credenciales para la aplicación y las migraciones de base de datos.
- Registro de auditoría y `Correlation ID` para apoyar el seguimiento de solicitudes.
- Backend en contenedor ejecutado con usuario sin privilegios, según la configuración de despliegue.
- Secretos y credenciales configurados fuera del código fuente.

## Documentación y evidencias

| Recurso | Contenido |
|---|---|
| [Informe Final](Fase%202/Evidencias%20Grupales/03_Informe_Final) | Informe Final del equipo, con intereses, conclusiones y reflexión de cada integrante en inglés |
| [Gestión Scrum](Fase%202/Evidencias%20Grupales/02_Gestion_Scrum) | Product Backlog, Sprint Backlog, Definición de Terminado, Carta Gantt, Sprint Reviews y retrospectivas |
| [Evidencias individuales](Fase%202/Evidencias%20Individuales) | Diarios 2.1, informes individuales y autoevaluaciones de las Fases 1, 2 y 3 |
| [Documentación técnica](Fase%202/Evidencias%20Proyecto/Evidencias%20de%20documentacion) | Arquitectura v2.0 y diagramas, pruebas y UAT, despliegue, mantenimiento, manuales y capacitación |
| [Base de datos](Fase%202/Evidencias%20Proyecto/Evidencias%20de%20base%20de%20datos) | Modelo entidad-relación, migraciones y respaldo |
| [Fase 1](Fase%201) | Requerimientos (StRS, SyRS, SRS), historias de usuario y planificación inicial |
| [`docs/API_MOVIL.md`](docs/API_MOVIL.md) | Integración, autenticación y sincronización móvil |
| [`frontend/SEGURIDAD_DEPENDENCIAS.md`](frontend/SEGURIDAD_DEPENDENCIAS.md) | Revisión de dependencias y riesgos aceptados |
| `/docs` y `/redoc` | Documentación de la API generada por FastAPI, con la API en ejecución |

## Equipo

| Integrante | Responsabilidad |
|---|---|
| **Pedro Núñez** | Product Owner · Frontend |
| **José Ballesteros** | Scrum Master · Backend · Base de datos |
| **Yarek Larraguibel** | Desarrollo móvil · Expo / React Native |

**Cliente:** Colmenares Tres Pinos  
**Institución:** DUOC UC · Sede Melipilla · Ingeniería en Informática · APT122  
**Metodología:** Scrum

---

<div align="center">

Proyecto académico desarrollado para Colmenares Tres Pinos · 2026

</div>
