-- =====================================================================
-- Xservicios - Corrección del esquema para la DEMO
-- ---------------------------------------------------------------------
-- Aplica sobre una base creada con `xservicios_db.sql` las correcciones
-- que el volcado original no incluye:
--   * PRIMARY KEY faltante en xserv_choferes
--   * AUTO_INCREMENT faltante en 7 tablas (sin él, crear choferes,
--     vehículos, usuarios, rutas, etc. falla con "id cannot be null")
--   * Columnas usadas por el código y creadas solo por migraciones o
--     nunca creadas (foto_url, color, descripcion)
--   * Tabla i18n requerida por TranslateBehavior en XservServicios
-- Es idempotente: se puede ejecutar varias veces.
-- =====================================================================

SET NAMES utf8mb4;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';

-- El volcado trae un servicio de prueba con id=0 ("hola", $99,999,999.99)
-- que además impide activar AUTO_INCREMENT en xserv_servicios.
DELETE FROM xserv_servicios WHERE id = 0;

-- Clave primaria faltante en choferes
SET @has_pk := (SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
                WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'xserv_choferes'
                  AND CONSTRAINT_TYPE = 'PRIMARY KEY');
SET @sql := IF(@has_pk = 0,
    'ALTER TABLE xserv_choferes ADD PRIMARY KEY (id), ADD UNIQUE KEY usuario_id (usuario_id)',
    'DO 0');
PREPARE s FROM @sql; EXECUTE s; DEALLOCATE PREPARE s;

-- AUTO_INCREMENT faltantes
ALTER TABLE xserv_choferes     MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_rutas        MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_servicios    MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_ubicaciones  MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_usuarios     MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_valoraciones MODIFY id int(11) NOT NULL AUTO_INCREMENT;
ALTER TABLE xserv_vehiculos    MODIFY id int(11) NOT NULL AUTO_INCREMENT;

-- Columnas que el código usa
ALTER TABLE xserv_choferes  ADD COLUMN IF NOT EXISTS foto_url varchar(255) NULL DEFAULT NULL;
ALTER TABLE xserv_vehiculos ADD COLUMN IF NOT EXISTS color varchar(50) NULL DEFAULT NULL AFTER placa;
ALTER TABLE xserv_vehiculos ADD COLUMN IF NOT EXISTS foto_url varchar(255) NULL DEFAULT NULL AFTER color;
ALTER TABLE xserv_servicios ADD COLUMN IF NOT EXISTS descripcion text NULL
    COMMENT 'Descripción en español (traducible con i18n)' AFTER nombre;

-- Tabla de traducciones (TranslateBehavior)
CREATE TABLE IF NOT EXISTS i18n (
    id int NOT NULL AUTO_INCREMENT,
    locale varchar(6) NOT NULL,
    model varchar(255) NOT NULL,
    foreign_key int(10) NOT NULL,
    field varchar(255) NOT NULL,
    content text,
    PRIMARY KEY (id),
    UNIQUE INDEX I18N_LOCALE_FIELD (locale, model, foreign_key, field),
    INDEX I18N_FIELD (model, foreign_key, field)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
