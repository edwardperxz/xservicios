#!/usr/bin/env bash
# =====================================================================
# Xservicios - Preparar o reiniciar la base de datos de DEMO
# ---------------------------------------------------------------------
# Uso:
#   bin/demo-setup.sh            # crea la BD desde cero + datos demo
#   bin/demo-setup.sh --reset    # solo recarga los datos demo (rápido,
#                                # ideal justo antes de presentar)
#
# Variables opcionales (por defecto, las de XAMPP):
#   DB_HOST=127.0.0.1 DB_PORT=3306 DB_USER=root DB_PASS= DB_NAME=xservicios_db
#   MYSQL=mysql   (ruta al cliente, p. ej. /c/xampp/mysql/bin/mysql.exe)
# =====================================================================
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEMO_DIR="$ROOT/docs/demo"

DB_HOST="${DB_HOST:-127.0.0.1}"
DB_PORT="${DB_PORT:-3306}"
DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-}"
DB_NAME="${DB_NAME:-xservicios_db}"
MYSQL="${MYSQL:-mysql}"

args=(-h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" --default-character-set=utf8mb4)
if [[ -n "$DB_PASS" ]]; then
  args+=("-p$DB_PASS")
fi

run_sql() { "$MYSQL" "${args[@]}" "$@"; }

if [[ "${1:-}" != "--reset" ]]; then
  echo "→ Creando base de datos '$DB_NAME' (se borra si existe)…"
  run_sql -e "DROP DATABASE IF EXISTS \`$DB_NAME\`;
              CREATE DATABASE \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
  echo "→ Importando esquema base (xservicios_db.sql)…"
  run_sql "$DB_NAME" < "$ROOT/xservicios_db.sql"
fi

echo "→ Aplicando correcciones de esquema…"
run_sql "$DB_NAME" < "$DEMO_DIR/01_fix_schema.sql"

echo "→ Cargando datos de demostración…"
run_sql "$DB_NAME" < "$DEMO_DIR/02_demo_data.sql"

echo
echo "✔ Demo lista. Contraseña de todas las cuentas: Demo2026!"
echo "    admin   → Administrador   (/panel/admin)"
echo "    maria   → Cliente          (/myreservations, /rateservice)"
echo "    john    → Cliente (inglés)"
echo "    carlos  → Chofer con viaje hoy (/requests, /chofer/viajes)"
echo "  Guion de presentación: docs/DEMO.md"
