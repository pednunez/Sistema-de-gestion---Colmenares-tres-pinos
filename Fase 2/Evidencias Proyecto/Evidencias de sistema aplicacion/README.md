# Evidencias del sistema

## Sistema publicado

| Componente | Dónde |
|---|---|
| Sitio web | https://colmenarestrespinos.tech |
| API REST | https://api.colmenarestrespinos.tech (documentación OpenAPI en `/docs` con la API en ejecución) |
| App móvil | APK Android generada con Expo EAS e instalada en tablet |

## Código fuente

| Carpeta | Contenido | Pruebas |
|---|---|---|
| [`backend/`](../../../backend) | API FastAPI: 15 módulos, 68 endpoints, modelos, servicios y migraciones Alembic | 185 pruebas (`python tests/run_isolated.py`) |
| [`frontend/`](../../../frontend) | Sitio web React + Vite | 22 unitarias, 135 de pantalla y 10 E2E con Playwright |
| [`mobile/`](../../../mobile) | App Expo / React Native con SQLite y sincronización | Type-check con `npx tsc --noEmit` |

## Capturas

Capturas del sitio web usadas en el manual de usuario. Algunas muestran datos de ejemplo.

| Captura | Pantalla |
|---|---|
| `01-login.jpg` | Inicio de sesión |
| `02-dashboard.jpg` · `03-dashboard-alerta-inspeccion.jpg` | Dashboard con indicadores, gráfico de estados y alertas |
| `04-apiarios.jpg` · `05-apiario-nuevo.jpg` | Apiarios |
| `06-colmenas.jpg` · `07-colmena-nueva.jpg` · `08-colmenas-lote.jpg` · `09-colmena-ficha.jpg` | Colmenas, creación en lote y ficha |
| `10-por-revisar.jpg` | Colmenas por revisar |
| `11-inspecciones.jpg` a `14-inspeccion-tratamiento.jpg` | Inspección: datos, marcos y tratamiento |
| `15-tratamientos.jpg` · `16-transferencias.jpg` | Tratamientos y transferencias de marcos |
| `17-stock.jpg` · `18-stock-movimiento.jpg` | Stock de bodega |
| `19-qr.jpg` · `20-qr-escanear.jpg` | Códigos QR |
| `21-reportes.jpg` · `22-auditoria.jpg` · `23-usuarios.jpg` | Reportes, auditoría y usuarios |
| `24-apicultor-inicio.jpg` · `25-apicultor-celular.jpg` | Vista del apicultor en computador y celular |

![Dashboard](Capturas/02-dashboard.jpg)
