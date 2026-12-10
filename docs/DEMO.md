# Demo de Xservicios

Guía para preparar y presentar el sistema en 10 minutos, con datos realistas
y cuentas para cada rol.

## 1. Preparar la base de datos

Con MySQL/MariaDB corriendo (XAMPP o nativo) y `config/app_local.php`
apuntando a `xservicios_db`:

```bash
bin/demo-setup.sh
```

El script crea la base desde cero, aplica las correcciones de esquema y carga
los datos demo. Acepta `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME` y
`MYSQL` (ruta al cliente; en XAMPP para Windows con Git Bash:
`MYSQL=/c/xampp/mysql/bin/mysql.exe`).

**Justo antes de presentar**, reinicia los datos (deshace lo que se haya
probado y recalcula las fechas para que "hoy" sea hoy):

```bash
bin/demo-setup.sh --reset
```

### Sin terminal (phpMyAdmin)

Crea la base `xservicios_db` (utf8mb4_unicode_ci) e importa, **en este orden**:

1. `xservicios_db.sql`
2. `docs/demo/01_fix_schema.sql`
3. `docs/demo/02_demo_data.sql`

Para reiniciar la demo basta con volver a importar el paso 3.

## 2. Cuentas

Contraseña de todas: **`Demo2026!`**

| Usuario  | Rol           | Qué mostrar                                              |
|----------|---------------|----------------------------------------------------------|
| `admin`  | Administrador | Dashboard, reservas, asignaciones, flota, reportes       |
| `maria`  | Cliente (ES)  | Mis reservas, valorar el viaje a Caldera                 |
| `john`   | Cliente (EN)  | Interfaz en inglés, viaje de hoy al aeropuerto           |
| `carlos` | Chofer        | Solicitud de hoy 14:00, aceptar, finalizar, incidencia   |
| `ana`, `luis`, `jose`, `pedro` | Choferes | Historial y estadísticas                 |

## 3. Qué contienen los datos

Las fechas se calculan desde el día en que se importan, así que siempre hay:

- **Hoy 14:00**: traslado aeropuerto → Boquete de John, asignado a Carlos
  (Coaster Ejecutiva 01).
- **Próximos días**: tour al Volcán Barú (asignado a Carlos), tour a Boca
  Chica (confirmado), retiro corporativo y cena en Boquete (pendientes).
- **Historial**: 5 viajes completados con ejecución real (horas, km, GPS),
  2 incidencias resueltas, 4 valoraciones (una pendiente de moderación).
- **Un viaje de María sin valorar** (Caldera, hace 4 días) para la demo de
  valoración.
- 4 vehículos (uno en mantenimiento), 5 choferes con foto, 10 ubicaciones
  de Chiriquí, 8 rutas y 6 servicios con descripción en español e inglés.

## 4. Guion sugerido (≈10 min)

### a) Sitio público (1 min)
1. `/home` → presentar la marca y cambiar idioma ES/EN.
2. `/services` → abrir **Traslado Aeropuerto** (precio, descripción).
3. `/fleet` → flota con fotos.

### b) Cliente (3 min) — `maria`
1. Iniciar sesión. **Mis Reservas**: pestañas Próximos, Completadas,
   Canceladas y Pendientes.
2. `/rateservice` → abrir el viaje a **Aguas Termales de Caldera**, valorar
   chofer, vehículo y servicio con comentario → **Finalizar**. Pasa a
   "Valoraciones pasadas".
3. Opcional: `/services/2` → **Reservar** → aceptar términos: se genera un
   código `RSV-…` que aparece en Mis Reservas como pendiente.

> Para mostrar el registro: `/signup` (nombre, teléfono, correo, contraseña).
> La cuenta nueva ya puede reservar al instante.

### c) Administrador (3 min) — `admin`
1. **Dashboard**: reservas de hoy y del mes, ocupación de flota, calificación
   promedio, estado de reservas.
2. **Reservaciones → Nueva**: elegir cliente *John Smith*, servicio y fecha;
   el ITBMS (7 %) se calcula solo.
3. **Asignaciones**, **Flota Vehicular** (fotos, unidad en mantenimiento) y
   **Choferes** (perfil, viajes, valoraciones, estadísticas).
4. **Valoraciones**: moderar la reseña pendiente.
5. **Reportes**: exportar a CSV/PDF.

### d) Chofer (3 min) — `carlos`
1. **Solicitudes** (`/requests`): estadísticas del mes y el viaje de hoy a
   las 14:00 → **Aceptar**.
2. **Viajes** (`/chofer/viajes`) → abrir el viaje en curso.
3. **Reportar incidencia** (p. ej. tráfico) y **Finalizar viaje** con una
   observación.
4. Volver como `john`: la reserva aparece en *Completadas* y ya se puede
   valorar. Así se cierra el ciclo reserva → asignación → ejecución →
   valoración.

## 5. Problemas comunes

| Síntoma | Solución |
|---|---|
| `Access denied` al ejecutar el script | Pasa `DB_USER`/`DB_PASS` correctos. |
| La página muestra "Database Error" | Revisa `config/app_local.php` (usuario, contraseña, base). |
| No aparece el viaje de "hoy" | Ejecuta `bin/demo-setup.sh --reset` el mismo día de la demo. |
| Las fotos no cargan | Sirve la app con `bin/cake server` o desde `webroot/` en Apache. |
