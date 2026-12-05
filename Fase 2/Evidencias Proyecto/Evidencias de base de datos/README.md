# Evidencias de base de datos

PostgreSQL administrado en Neon (rama Production). El esquema tiene **17 tablas** y se versiona con **12 migraciones Alembic**. La revisión vigente es `f4c9b7d2e601`.

![Modelo entidad-relación](Diagrama_5_Entidad_Relacion.png)

## Tablas por área

| Área | Tablas |
|---|---|
| Operación apícola | `apiarios`, `colmenas`, `colmena_marcos_estado`, `inspecciones`, `inspeccion_marcos`, `tratamientos`, `transferencias_marcos` |
| Bodega e inventario | `inventario_stock`, `inventario_movimientos`, `inventario_incidencias`, `stock_minimos` |
| Seguridad y trazabilidad | `usuarios`, `auditoria` |
| Revisión por grupos (construida y desactivada) | `grupos_colmenas`, `grupos_colmenas_asignaciones`, `sesiones_revision`, `sesiones_revision_colmenas` |

## Migraciones (en orden)

| # | Revisión | Cambio |
|---|---|---|
| 1 | `f1f45ac5e130` | Línea base del esquema existente (15-10-2026) |
| 2 | `38c8b966d855` | Inventario general (16-10-2026) |
| 3 | `b7f2c8e90a41` | Más materiales y mínimos de stock |
| 4 | `c4d1a7e2b9f3` | Techos en el catálogo y destino de las salidas de stock |
| 5 | `d5e2f8a1c6b4` | Grupos o filas de colmenas e historial de asignaciones |
| 6 | `e7a3c9d2f1b5` | Permisos de la cuenta de la app sobre las tablas de grupos |
| 7 | `f2b8d4e6a9c1` | `id_cliente` en inspecciones y tratamientos (sincronización móvil sin duplicados) |
| 8 | `a9c4e1f7b3d2` | Sesiones de revisión por grupo |
| 9 | `b3d7f9a2c5e8` | Escala de estado de la inspección |
| 10 | `c6e2a9d4f501` | Retiro de marcos a bodega y nuevos materiales (S3-T05) |
| 11 | `e9a3c2d5f704` | Estado de marcos por piso y detalle de transferencias (S3-T06) |
| 12 | `f4c9b7d2e601` | Extracción de miel como movimiento de inventario (S3-T07) |

Código de las migraciones: [`backend/alembic/versions/`](../../../backend/alembic/versions).

## Integridad y seguridad

- Claves foráneas, restricciones CHECK y UNIQUE, índices y bajas lógicas (nada se borra).
- La API usa la cuenta restringida `colmenares_app`; las migraciones se aplican con la cuenta propietaria.
- Auditoría con datos anteriores y nuevos (JSONB) de cada cambio.

## Respaldo y restauración (18-11-2026)

El respaldo de producción se generó con `pg_dump`, se verificó con su hash SHA-256 y se restauró en un PostgreSQL aislado y sin red. La restauración recuperó 7 apiarios, 526 colmenas (520 activas), 28 inspecciones, 5 tratamientos, 8 transferencias, 7 usuarios, 812 registros de auditoría y la revisión Alembic `f4c9b7d2e601`. El procedimiento está en el Plan de mantenimiento del backend (`Evidencias de documentacion/03_Despliegue_y_Operacion`).
