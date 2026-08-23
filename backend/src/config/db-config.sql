-- Ejecutar desde la bd posgres. postgres=# 
-- 1. Crear el usuario específico para tu proyecto con el password que hayas definido en el archivo .env
CREATE USER tasklist_user WITH PASSWORD 'Your_Password_Here';

-- 2. Crear la base de datos asignando a ese usuario como propietario
CREATE DATABASE tasklist_db OWNER tasklist_user;

-- 3. Darle todos los permisos sobre la base de datos (por si la BD ya existía)
GRANT ALL PRIVILEGES ON DATABASE tasklist_db TO tasklist_user;


--Ejecutar desde la base de datos tasklist_db, esto es si por lo que sea al momento de crear la tablas no lo hicimos como tasklist_user
--- 4. Asignar el propietario de las tablas al usuario no hace falta ejecutar esto solo en caso de problemas de permisos
ALTER TABLE users OWNER TO tasklist_user;
ALTER TABLE tasks OWNER TO tasklist_user;
ALTER TYPE user_status OWNER TO tasklist_user;