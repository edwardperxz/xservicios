-- =====================================================================
-- Xservicios - Datos de DEMOSTRACIÓN
-- ---------------------------------------------------------------------
-- Reemplaza TODOS los datos de la base por un conjunto coherente y
-- realista para presentar el sistema. Las fechas se calculan a partir
-- de CURDATE(), así que la demo siempre muestra viajes de hoy, próximos
-- y pasados sin importar cuándo se importe.
--
-- Requiere haber aplicado antes 01_fix_schema.sql.
--
-- Contraseña de todas las cuentas demo:  Demo2026!
--   admin      -> Administrador          (/panel/admin)
--   maria      -> Cliente (español)      (/myreservations, /rateservice)
--   john       -> Cliente (inglés)
--   carlos     -> Chofer con viaje hoy   (/chofer/viajes)
--   ana, luis, jose, pedro -> Choferes
-- =====================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE xserv_incidencias_viaje;
TRUNCATE TABLE xserv_ejecucion_viajes;
TRUNCATE TABLE xserv_valoraciones;
TRUNCATE TABLE xserv_notificaciones;
TRUNCATE TABLE xserv_asignaciones;
TRUNCATE TABLE xserv_reservas;
TRUNCATE TABLE xserv_rutas;
TRUNCATE TABLE xserv_servicios_destinos;
TRUNCATE TABLE xserv_destinos;
TRUNCATE TABLE xserv_ubicaciones;
TRUNCATE TABLE xserv_choferes;
TRUNCATE TABLE xserv_vehiculos;
TRUNCATE TABLE xserv_clientes;
TRUNCATE TABLE xserv_usuarios;
TRUNCATE TABLE xserv_servicios;
TRUNCATE TABLE xserv_configuraciones;
DELETE FROM i18n WHERE model = 'XservServicios';

SET @pwd := '$2y$10$xc50Gb3/ey3.jABbQr4Z9uIjvcjuPIhYfq5f7f9Rd6Gh6Zphz9GDC'; -- Demo2026!

-- ---------------------------------------------------------------------
-- Usuarios
-- ---------------------------------------------------------------------
INSERT INTO xserv_usuarios (id, username, password, rol, estado, correo, nombre, telefono, identificacion) VALUES
(1, 'admin',  @pwd, 'admin',    'activo', 'admin@xservicios.demo',  'Administración Xservicios', '+507 775-0000', NULL),
(2, 'maria',  @pwd, 'operador', 'activo', 'maria@xservicios.demo',  'María González',            '+507 6612-3344', '4-765-1234'),
(3, 'john',   @pwd, 'operador', 'activo', 'john@xservicios.demo',   'John Smith',                '+1 305 555 0142', 'PA1234567'),
(4, 'carlos', @pwd, 'chofer',   'activo', 'carlos@xservicios.demo', 'Carlos Rodríguez',          '+507 6700-1101', '4-701-1101'),
(5, 'ana',    @pwd, 'chofer',   'activo', 'ana@xservicios.demo',    'Ana Castillo',              '+507 6700-1102', '4-702-1102'),
(6, 'luis',   @pwd, 'chofer',   'activo', 'luis@xservicios.demo',   'Luis Samudio',              '+507 6700-1103', '4-703-1103'),
(7, 'jose',   @pwd, 'chofer',   'activo', 'jose@xservicios.demo',   'José Pittí',                '+507 6700-1104', '4-704-1104'),
(8, 'pedro',  @pwd, 'chofer',   'activo', 'pedro@xservicios.demo',  'Pedro Morales',             '+507 6700-1105', '4-705-1105');

INSERT INTO xserv_clientes (id, usuario_id, identificacion_fiscal, direccion_facturacion, idioma_preferido) VALUES
(1, 2, '4-765-1234', 'Calle Central, Boquete, Chiriquí', 'es'),
(2, 3, 'PA1234567',  'Hotel Ciudad de David, David, Chiriquí', 'en');

-- ---------------------------------------------------------------------
-- Flota y choferes
-- ---------------------------------------------------------------------
INSERT INTO xserv_vehiculos (id, tipo, nombre_unidad, capacidad_max, placa, color, foto_url, anio, kilometraje_actual, estado_operativo) VALUES
(1, 'coaster', 'Coaster Ejecutiva 01', 29, 'XS-1001', 'Blanco perla', '/img/vehiculos/1772492064_cos1.webp', 2023, 48210, 'asignado'),
(2, 'coaster', 'Coaster Ejecutiva 02', 29, 'XS-1002', 'Plata',        '/img/vehiculos/1772492073_cos2.webp', 2022, 71540, 'disponible'),
(3, 'bus_15',  'Bus Confort 15-A',    15, 'XS-2001', 'Blanco',       '/img/vehiculos/bus15_xservicios.png', 2024, 22980, 'disponible'),
(4, 'bus_15',  'Bus Confort 15-B',    15, 'XS-2002', 'Negro',        '/img/vehiculos/bus15_xservicios.png', 2021, 98310, 'mantenimiento');

INSERT INTO xserv_choferes (id, usuario_id, estado, fecha_ingreso, tipo_licencia, disponibilidad, foto_url) VALUES
(1, 4, 'activo', DATE_SUB(CURDATE(), INTERVAL 6 YEAR),  'E3 - Transporte de pasajeros', 'asignado',      '/img/choferes/1772491836_chofer1.webp'),
(2, 5, 'activo', DATE_SUB(CURDATE(), INTERVAL 3 YEAR),  'E3 - Transporte de pasajeros', 'disponible',    '/img/choferes/1772491842_choferana.webp'),
(3, 6, 'activo', DATE_SUB(CURDATE(), INTERVAL 4 YEAR),  'E2 - Transporte de pasajeros', 'disponible',    '/img/choferes/1772491848_chofer2.avif'),
(4, 7, 'activo', DATE_SUB(CURDATE(), INTERVAL 2 YEAR),  'E2 - Transporte de pasajeros', 'disponible',    '/img/choferes/1772491853_chofer4.avif'),
(5, 8, 'activo', DATE_SUB(CURDATE(), INTERVAL 18 MONTH),'E3 - Transporte de pasajeros', 'no_disponible', '/img/choferes/1772491878_chofer5.jpg');

-- ---------------------------------------------------------------------
-- Ubicaciones, destinos y rutas
-- ---------------------------------------------------------------------
INSERT INTO xserv_ubicaciones (id, nombre, EN_PROVINCIAS, direccion_gps) VALUES
(1,  'David (Parque Cervantes)',          'Chiriquí', '8.4273,-82.4308'),
(2,  'Aeropuerto Internacional Enrique Malek', 'Chiriquí', '8.3910,-82.4350'),
(3,  'Boquete',                            'Chiriquí', '8.7800,-82.4410'),
(4,  'Volcán Barú (sendero Boquete)',      'Chiriquí', '8.8080,-82.5430'),
(5,  'Cerro Punta',                        'Chiriquí', '8.8490,-82.5720'),
(6,  'Playa Las Lajas',                    'Chiriquí', '8.1660,-81.8650'),
(7,  'Boca Chica',                         'Chiriquí', '8.2160,-82.2170'),
(8,  'Aguas Termales de Caldera',          'Chiriquí', '8.6450,-82.3800'),
(9,  'Bocas del Toro (Almirante)',         'Bocas del Toro', '9.2990,-82.3940'),
(10, 'Ciudad de Panamá',                   'Panamá',   '8.9824,-79.5199');

INSERT INTO xserv_destinos (id, ubicacion_id, descripcion_es, descripcion_en, es_popular) VALUES
(1, 3, 'Pueblo de montaña famoso por su café geisha, clima fresco y senderos.', 'Mountain town famous for geisha coffee, cool weather and trails.', 1),
(2, 4, 'El punto más alto de Panamá; desde la cima se ven ambos océanos.',      'Panama''s highest point; both oceans are visible from the summit.', 1),
(3, 5, 'Valle agrícola de fresas, flores y el Parque Internacional La Amistad.', 'Farming valley of strawberries, flowers and La Amistad park.', 0),
(4, 6, 'Una de las playas más largas de Centroamérica, arena gris y olas suaves.', 'One of Central America''s longest beaches, with gentle waves.', 1),
(5, 7, 'Puerta de entrada al Golfo de Chiriquí, islas y avistamiento de ballenas.', 'Gateway to the Gulf of Chiriquí, islands and whale watching.', 1),
(6, 8, 'Pozas termales naturales junto al río Caldera.',                        'Natural hot springs by the Caldera river.', 0);

INSERT INTO xserv_rutas (id, origen_id, destino_id, precio_base, tiempo_estimado_min) VALUES
(1, 2, 1,  25.00, 15),
(2, 2, 3,  45.00, 50),
(3, 1, 3,  35.00, 45),
(4, 3, 4, 120.00, 90),
(5, 1, 6, 150.00, 75),
(6, 1, 7,  90.00, 50),
(7, 1, 8,  70.00, 40),
(8, 1, 9, 180.00, 210);

-- ---------------------------------------------------------------------
-- Servicios (español en descripcion, inglés vía i18n)
-- ---------------------------------------------------------------------
INSERT INTO xserv_servicios (id, nombre, descripcion, descripcion_es, descripcion_en, precio_base, variantes, estado) VALUES
(1, 'Traslado Urbano',
    'Traslados privados dentro de David y alrededores en unidades climatizadas, con chofer bilingüe y puntualidad garantizada.',
    'Traslados privados dentro de David y alrededores en unidades climatizadas, con chofer bilingüe y puntualidad garantizada.',
    'Private transfers within David and surroundings in air-conditioned vehicles with a bilingual driver and guaranteed punctuality.',
    25.00, NULL, 'activo'),
(2, 'Traslado Aeropuerto',
    'Recogida en el Aeropuerto Enrique Malek con seguimiento de vuelo, letrero de bienvenida y ayuda con el equipaje hasta su hotel.',
    'Recogida en el Aeropuerto Enrique Malek con seguimiento de vuelo, letrero de bienvenida y ayuda con el equipaje hasta su hotel.',
    'Pick-up at Enrique Malek Airport with flight tracking, a welcome sign and luggage help all the way to your hotel.',
    45.00, NULL, 'activo'),
(3, 'Tour a la Montaña',
    'Día completo por Boquete y Volcán Barú: fincas de café, miradores y almuerzo típico. Ideal para grupos y familias.',
    'Día completo por Boquete y Volcán Barú: fincas de café, miradores y almuerzo típico. Ideal para grupos y familias.',
    'Full day through Boquete and Barú Volcano: coffee farms, viewpoints and a local lunch. Ideal for groups and families.',
    120.00, NULL, 'activo'),
(4, 'Transporte Corporativo',
    'Movilidad ejecutiva para eventos, congresos y personal. Facturación empresarial y unidades exclusivas por contrato.',
    'Movilidad ejecutiva para eventos, congresos y personal. Facturación empresarial y unidades exclusivas por contrato.',
    'Executive mobility for events, conferences and staff. Corporate invoicing and dedicated vehicles under contract.',
    80.00, NULL, 'activo'),
(5, 'Transporte Escolar',
    'Rutas escolares seguras con choferes certificados, monitoreo del viaje y comunicación directa con los padres.',
    'Rutas escolares seguras con choferes certificados, monitoreo del viaje y comunicación directa con los padres.',
    'Safe school routes with certified drivers, trip monitoring and direct communication with parents.',
    60.00, NULL, 'activo'),
(6, 'Tour Costero',
    'Escapada a Las Lajas o Boca Chica con paradas panorámicas, tiempo libre en la playa y regreso al atardecer.',
    'Escapada a Las Lajas o Boca Chica con paradas panorámicas, tiempo libre en la playa y regreso al atardecer.',
    'Getaway to Las Lajas or Boca Chica with scenic stops, free time on the beach and a sunset return.',
    150.00, NULL, 'activo');

INSERT INTO i18n (locale, model, foreign_key, field, content)
SELECT 'en', 'XservServicios', id, 'descripcion', descripcion_en FROM xserv_servicios;

INSERT INTO xserv_servicios_destinos (servicio_id, destino_id, orden_visita) VALUES
(3, 1, 1), (3, 2, 2), (3, 3, 3),
(6, 4, 1), (6, 5, 2);

-- ---------------------------------------------------------------------
-- Reservas: pasadas (completadas/canceladas), hoy y próximas
-- ---------------------------------------------------------------------
INSERT INTO xserv_reservas (id, codigo_reserva, cliente_id, servicio_id, ruta_id, fecha, hora, pasajeros, precio_pactado, itbms_pactado, punto_recogida, punto_destino, observaciones, estado, estado_pago, created_at) VALUES
-- Completadas
(1,  'RSV-DEMO-0001', 1, 2, 2, DATE_SUB(CURDATE(), INTERVAL 40 DAY), '09:30:00', 4,  45.00,  3.15, 'Aeropuerto Enrique Malek', 'Hotel Panamonte, Boquete', 'Vuelo CM 714', 'completada', 'pagado', DATE_SUB(NOW(), INTERVAL 45 DAY)),
(2,  'RSV-DEMO-0002', 1, 3, 4, DATE_SUB(CURDATE(), INTERVAL 25 DAY), '05:00:00', 8, 120.00,  8.40, 'Boquete centro', 'Volcán Barú', 'Salida temprano para el amanecer', 'completada', 'pagado', DATE_SUB(NOW(), INTERVAL 30 DAY)),
(3,  'RSV-DEMO-0003', 2, 6, 5, DATE_SUB(CURDATE(), INTERVAL 18 DAY), '08:00:00', 12, 150.00, 10.50, 'Hotel Ciudad de David', 'Playa Las Lajas', 'Family trip, cooler on board please', 'completada', 'pagado', DATE_SUB(NOW(), INTERVAL 22 DAY)),
(4,  'RSV-DEMO-0004', 2, 4, NULL, DATE_SUB(CURDATE(), INTERVAL 10 DAY), '07:30:00', 20, 80.00,  5.60, 'Hotel Ciudad de David', 'Centro de Convenciones, David', 'Conference shuttle', 'completada', 'pagado', DATE_SUB(NOW(), INTERVAL 14 DAY)),
(5,  'RSV-DEMO-0005', 1, 3, 7, DATE_SUB(CURDATE(), INTERVAL 4 DAY),  '10:00:00', 3,  70.00,  4.90, 'David', 'Aguas Termales de Caldera', NULL, 'completada', 'pagado', DATE_SUB(NOW(), INTERVAL 7 DAY)),
-- Cancelada
(6,  'RSV-DEMO-0006', 1, 1, 1, DATE_SUB(CURDATE(), INTERVAL 8 DAY),  '15:00:00', 2,  25.00,  1.75, 'Aeropuerto Enrique Malek', 'David centro', 'Vuelo cancelado', 'cancelada', 'reembolsado', DATE_SUB(NOW(), INTERVAL 9 DAY)),
-- Hoy (asignada a Carlos)
(7,  'RSV-DEMO-0007', 2, 2, 2, CURDATE(), '14:00:00', 6,  45.00,  3.15, 'Aeropuerto Enrique Malek', 'Boquete Valley Inn', 'Flight CM 712 - 6 pax, 8 bags', 'asignada', 'pagado', DATE_SUB(NOW(), INTERVAL 3 DAY)),
-- Próximas
(8,  'RSV-DEMO-0008', 1, 3, 4, DATE_ADD(CURDATE(), INTERVAL 2 DAY),  '06:00:00', 10, 120.00, 8.40, 'Boquete centro', 'Volcán Barú', 'Grupo de la empresa', 'asignada', 'parcial', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(9,  'RSV-DEMO-0009', 2, 6, 6, DATE_ADD(CURDATE(), INTERVAL 5 DAY),  '08:30:00', 4,  150.00, 10.50, 'Hotel Ciudad de David', 'Boca Chica', 'Whale watching tour', 'confirmada', 'pagado', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(10, 'RSV-DEMO-0010', 1, 4, NULL, DATE_ADD(CURDATE(), INTERVAL 7 DAY), '08:00:00', 25, 80.00, 5.60, 'Plaza Terronal, David', 'Boquete', 'Retiro corporativo', 'pendiente', 'pendiente', NOW()),
(11, 'RSV-DEMO-0011', 2, 1, 3, DATE_ADD(CURDATE(), INTERVAL 3 DAY), '19:00:00', 2,  25.00,  1.75, 'David centro', 'Restaurante en Boquete', NULL, 'pendiente', 'pendiente', NOW()),
(12, 'RSV-DEMO-0012', 1, 2, 2, DATE_ADD(CURDATE(), INTERVAL 12 DAY), '11:15:00', 3, 45.00,  3.15, 'Aeropuerto Enrique Malek', 'Boquete', 'Vuelo CM 716', 'confirmada', 'pendiente', NOW());

-- ---------------------------------------------------------------------
-- Asignaciones chofer + vehículo
-- ---------------------------------------------------------------------
INSERT INTO xserv_asignaciones (id, reserva_id, chofer_id, vehiculo_id, asignado_por_id, fecha_inicio_pactada, fecha_fin_pactada, estado_asignacion, observaciones_chofer) VALUES
(1, 1, 1, 3, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 40 DAY), '09:30:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 40 DAY), '11:00:00'), 'finalizada', 'Sin novedades'),
(2, 2, 2, 1, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 25 DAY), '05:00:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 25 DAY), '13:00:00'), 'finalizada', 'Clientes muy satisfechos'),
(3, 3, 1, 1, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 18 DAY), '08:00:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 18 DAY), '18:00:00'), 'finalizada', 'Desvío por tráfico en la Interamericana'),
(4, 4, 3, 2, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 10 DAY), '07:30:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 10 DAY), '17:30:00'), 'finalizada', NULL),
(5, 5, 1, 3, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 4 DAY),  '10:00:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 4 DAY),  '15:00:00'), 'finalizada', NULL),
(6, 7, 1, 1, 1, TIMESTAMP(CURDATE(), '14:00:00'), TIMESTAMP(CURDATE(), '16:00:00'), 'programada', NULL),
(7, 8, 1, 1, 1, TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 2 DAY), '06:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 2 DAY), '14:00:00'), 'programada', NULL),
(8, 9, 4, 3, 1, TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 5 DAY), '08:30:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 5 DAY), '16:30:00'), 'programada', NULL);

-- ---------------------------------------------------------------------
-- Ejecución de viajes e incidencias (trazabilidad)
-- ---------------------------------------------------------------------
INSERT INTO xserv_ejecucion_viajes (id, asignacion_id, hora_inicio_real, hora_fin_real, km_inicio, km_fin, lat_inicio, lng_inicio, lat_fin, lng_fin, estado_ejecucion, observaciones_finales) VALUES
(1, 1, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 40 DAY), '09:35:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 40 DAY), '10:31:00'), 21950, 21998, 8.39100000, -82.43500000, 8.78000000, -82.44100000, 'completado', 'Entrega puntual'),
(2, 2, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 25 DAY), '05:02:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 25 DAY), '12:40:00'), 46980, 47062, 8.78000000, -82.44100000, 8.80800000, -82.54300000, 'completado', 'Tour completo'),
(3, 3, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 18 DAY), '08:05:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 18 DAY), '18:20:00'), 47062, 47240, 8.42730000, -82.43080000, 8.16600000, -81.86500000, 'completado', 'Retraso de 20 min por obras'),
(4, 4, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 10 DAY), '07:28:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 10 DAY), '17:35:00'), 71420, 71540, 8.42730000, -82.43080000, 8.42730000, -82.43080000, 'completado', NULL),
(5, 5, TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 4 DAY),  '10:01:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 4 DAY),  '14:50:00'), 22900, 22980, 8.42730000, -82.43080000, 8.64500000, -82.38000000, 'completado', NULL);

INSERT INTO xserv_incidencias_viaje (id, ejecucion_id, tipo_incidencia, descripcion, latitud_incidencia, longitud_incidencia, severidad, resuelto) VALUES
(1, 3, 'trafico', 'Obras en la Vía Interamericana a la altura de San Félix; desvío de 20 minutos.', 8.28000000, -81.87000000, 'baja', 1),
(2, 2, 'clima',   'Neblina densa en el ascenso; se redujo la velocidad por seguridad.',            8.80000000, -82.52000000, 'media', 1);

-- ---------------------------------------------------------------------
-- Valoraciones de clientes
-- ---------------------------------------------------------------------
INSERT INTO xserv_valoraciones (id, reserva_id, calificacion, puntuacion_limpieza, puntuacion_puntualidad, comentarios, mostrar_en_web, estado_moderacion, created_at) VALUES
(1, 1, 5, 5, 5, 'Carlos nos esperaba con el letrero al salir. Vehículo impecable y muy amable.', 1, 'aprobado', DATE_SUB(NOW(), INTERVAL 39 DAY)),
(2, 2, 5, 5, 4, 'El amanecer en el Barú fue inolvidable. Ana conoce cada rincón de la montaña.', 1, 'aprobado', DATE_SUB(NOW(), INTERVAL 24 DAY)),
(3, 3, 4, 5, 3, 'Great beach day. A bit of traffic on the way but the driver kept us informed.', 1, 'aprobado', DATE_SUB(NOW(), INTERVAL 17 DAY)),
(4, 4, 5, 4, 5, 'Very professional service for our conference. Will book again.', 1, 'pendiente', DATE_SUB(NOW(), INTERVAL 9 DAY));
-- La reserva 5 (Caldera) queda sin valorar para demostrar /rateservice con maria.

-- ---------------------------------------------------------------------
-- Notificaciones
-- ---------------------------------------------------------------------
INSERT INTO xserv_notificaciones (id, usuario_id, cliente_id, reserva_id, tipo_notificacion, medio, destinatario, contenido, estado_envio, enviado_at, created_at) VALUES
(1, 4, NULL, 7,  'asignacion_chofer',    'sistema', 'carlos@xservicios.demo', 'Nuevo viaje asignado hoy 14:00: Aeropuerto → Boquete Valley Inn (6 pax).', 'enviado', DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
(2, 4, NULL, 8,  'asignacion_chofer',    'sistema', 'carlos@xservicios.demo', 'Nuevo viaje asignado: Tour Volcán Barú (10 pax).', 'enviado', DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
(3, NULL, 2, 7,  'recordatorio',         'correo',  'john@xservicios.demo',   'Reminder: your airport pick-up is today at 2:00 PM.', 'enviado', NOW(), NOW()),
(4, NULL, 1, 12, 'confirmacion_reserva', 'whatsapp','+507 6612-3344',         'Su reserva RSV-DEMO-0012 fue confirmada.', 'pendiente', NULL, NOW());

-- ---------------------------------------------------------------------
-- Configuraciones del sistema
-- ---------------------------------------------------------------------
INSERT INTO xserv_configuraciones (clave, valor, tipo_dato, grupo, descripcion_parametro, editable_por_admin) VALUES
('itbms_porcentaje',        '7',                    'numeric', 'tarifas',        'Porcentaje de ITBMS aplicado a cada reserva', 1),
('moneda',                  'USD',                  'string',  'sistema',        'Moneda de facturación', 0),
('telefono_contacto',       '+507 775-0000',        'string',  'interfaz',       'Teléfono mostrado en el sitio público', 1),
('notificar_por_whatsapp',  'true',                 'boolean', 'notificaciones', 'Enviar confirmaciones por WhatsApp', 1),
('horario_operacion',       '{"inicio":"04:00","fin":"23:00"}', 'json', 'sistema', 'Horario de operación de la flota', 1);

SET FOREIGN_KEY_CHECKS = 1;
