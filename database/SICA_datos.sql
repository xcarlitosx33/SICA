-- SICA - DATOS DE PRUEBA REALISTAS PARA UN CENTRO Y UNA SEDE
-- Base objetivo: PostgreSQL local `sica`.
-- ESTRUCTURA: 1 centro, 1 sede, 60 ambientes, 4 roles.
-- VOLUMEN: 100 usuarios, 12 categorias, 60 tipos, 100.000 elementos,
-- 200.000 movimientos, 50.000 novedades, 12 trimestres y 2.000 programaciones.
-- Se crean 100.000 relaciones elemento-ambiente (cada elemento asignado a un ambiente).
--
-- ADVERTENCIA: DESTRUCTIVO PARA LOS DATOS DE LA APLICACION.
-- Borra y reemplaza los registros de las tablas SICA indicadas abajo.
-- No elimina tablas, estructura, migraciones ni tablas internas auth/contenttypes/sessions.
-- Haga backup antes de ejecutar. Ejecutar solo en desarrollo/pruebas.
--
-- Las direcciones, datos de inventario y usuarios demo son ficticios.
-- Los nombres de tablas corresponden a las convenciones Django de los modelos compartidos.

BEGIN;

-- Limpiar en orden de dependencias (hijo antes que padre).
DELETE FROM programacion_programacion;
DELETE FROM movimientos_movimiento;
DELETE FROM novedades_novedad;
DELETE FROM materiales_elemento_ambientes;
DELETE FROM materiales_elemento;
DELETE FROM materiales_tipoobjeto;
DELETE FROM materiales_categoriaobjeto;
DELETE FROM programacion_trimestre;
DELETE FROM ambientes_ambiente_formacion;
DELETE FROM ambientes_sedes_centro_formacion;
DELETE FROM ambientes_centro_formacion;
DELETE FROM recuperacion_clave;
DELETE FROM usuarios;
DELETE FROM roles;

-- 4 ROLES institucionales.
INSERT INTO roles (id,nombre,descripcion,estado,fecha_creacion,fecha_actualizacion) VALUES
(9001,'COORDINACIÓN ACADÉMICA','Gestiona la coordinación académica.',TRUE,NOW(),NOW()),
(9002,'INSTRUCTOR','Gestiona formación y ambientes asignados.',TRUE,NOW(),NOW()),
(9003,'DIRECTOR DE CENTRO','Administra la gestión general del centro.',TRUE,NOW(),NOW()),
(9004,'ADMIN EDIFICIO','Administra ambientes e infraestructura.',TRUE,NOW(),NOW());

-- 1 CENTRO.
INSERT INTO ambientes_centro_formacion
(id,nit,nombre_centro,telefono,direccion,email,estado)
VALUES
(9001,'NIT-SICA-CIDE-PRUEBA','Centro de Formación CIDE Soacha (PRUEBA)',
 '+57 601 7000000','Dirección ficticia de pruebas, Soacha, Cundinamarca',
 'cide.pruebas@sica.test',TRUE);

-- 1 SEDE asociada al único centro.
INSERT INTO ambientes_sedes_centro_formacion
(id,nombre_sede,direccion,centro_formacion_id)
VALUES
(9001,'Sede Principal','Dirección ficticia de pruebas - Sede Principal, Soacha',9001);

-- 60 AMBIENTES dentro de la única sede.
INSERT INTO ambientes_ambiente_formacion
(id,sede_id,numero_ambiente,tipo_ambiente,estado,capacidad)
SELECT
    9000+g,9001,
    'A-'||LPAD(g::text,3,'0'),
    (ARRAY[
      'Informática','Electrónica','Mecánica','Diseño','Multimedia',
      'Electricidad','Idiomas','Redes','Automatización','Laboratorio',
      'Soldadura','Emprendimiento'
    ])[((g-1)%12)+1],
    (g%9<>0),
    CASE WHEN g%4=0 THEN 40 WHEN g%4=1 THEN 25
         WHEN g%4=2 THEN 30 ELSE 35 END
FROM generate_series(1,60) AS g;

-- 12 CATEGORÍAS generales de inventario.
INSERT INTO materiales_categoriaobjeto (id,nombre_categoria,descripcion) VALUES
(9001,'Equipos de cómputo','Computadores, portátiles y periféricos.'),
(9002,'Redes y telecomunicaciones','Equipos e infraestructura de redes.'),
(9003,'Electrónica','Componentes y equipos electrónicos.'),
(9004,'Herramientas y equipos industriales','Herramientas manuales y maquinaria de taller.'),
(9005,'Equipos eléctricos','Instrumentos y equipos eléctricos.'),
(9006,'Equipos de laboratorio','Instrumentos para prácticas y mediciones.'),
(9007,'Equipos audiovisuales','Proyectores, pantallas y sonido.'),
(9008,'Mobiliario','Mesas, sillas, archivadores y estantería.'),
(9009,'Seguridad industrial','Elementos y equipos de protección.'),
(9010,'Equipos de impresión','Impresoras, escáneres y consumibles durables.'),
(9011,'Equipos automotrices','Herramientas y equipos de formación automotriz.'),
(9012,'Material didáctico','Recursos y equipos para formación.');

-- 60 TIPOS: cinco por categoría.
INSERT INTO materiales_tipoobjeto (id,categoria_id,nombre_tipo,descripcion)
SELECT
  9000+g,
  9001+((g-1)/5),
  (ARRAY[
    'Computador de escritorio','Computador portátil','Monitor','Teclado','Ratón',
    'Router','Switch','Punto de acceso','Cableado de red','Servidor',
    'Tarjeta electrónica','Fuente de alimentación','Protoboard','Osciloscopio','Kit electrónico',
    'Taladro','Esmeril','Juego de herramientas','Torno','Fresadora',
    'Multímetro','Pinza amperimétrica','Fuente regulada','Medidor eléctrico','Transformador',
    'Microscopio','Balanza','Calibrador','Termómetro','Kit de laboratorio',
    'Video proyector','Pantalla','Parlante','Micrófono','Cámara',
    'Mesa','Silla','Archivador','Estantería','Tablero',
    'Casco de seguridad','Guantes de protección','Gafas de seguridad','Arnés','Señalización',
    'Impresora láser','Impresora multifuncional','Escáner','Impresora de etiquetas','Plotter',
    'Escáner automotriz','Gato hidráulico','Compresor','Herramienta neumática','Banco de trabajo',
    'Kit didáctico','Modelo educativo','Tablero didáctico','Simulador','Material de práctica'
  ])[g],
  'Tipo de inventario de prueba perteneciente a la categoría correspondiente.'
FROM generate_series(1,60) AS g;

-- 100.000 ELEMENTOS. Se distribuyen entre los 60 tipos.
INSERT INTO materiales_elemento
(id,tipo_objeto_id,codigo_barras,nombre_objeto,marca_ingreso,fecha_ingreso,estado,vida_estimada_util)
SELECT
  9000+g,
  9001+((g-1)%60),
  'SICA-'||LPAD(g::text,8,'0'),
  CASE ((g-1)%60)+1
    WHEN 1 THEN 'Computador de escritorio'
    WHEN 2 THEN 'Computador portátil'
    WHEN 3 THEN 'Monitor'
    WHEN 4 THEN 'Teclado'
    WHEN 5 THEN 'Ratón'
    WHEN 6 THEN 'Router'
    WHEN 7 THEN 'Switch'
    WHEN 8 THEN 'Punto de acceso'
    WHEN 9 THEN 'Cableado de red'
    WHEN 10 THEN 'Servidor'
    ELSE 'Elemento de inventario tipo '||(((g-1)%60)+1)
  END||' #'||g,
  (ARRAY['Lenovo','HP','Dell','Epson','Cisco','Bosch','Fluke','Logitech','Genérico'])[((g-1)%9)+1],
  DATE '2023-01-01'+((g-1)%1400),
  (ARRAY['Disponible','En uso','En mantenimiento','Dado de baja'])[((g-1)%4)+1],
  (1+((g-1)%10))||' años'
FROM generate_series(1,100000) AS g;

-- 100.000 relaciones MANY-TO-MANY: cada elemento asignado a uno de los 60 ambientes.
INSERT INTO materiales_elemento_ambientes (elemento_id,ambiente_formacion_id)
SELECT 9000+g,9001+((g-1)%60)
FROM generate_series(1,100000) AS g;

-- 200.000 MOVIMIENTOS entre ambientes de la única sede.
INSERT INTO movimientos_movimiento
(id,elemento_id,ambiente_origen_id,ambiente_destino_id,
 tipo_movimiento,fecha_movimiento,hora_movimiento,estado_movimiento)
SELECT
  9000+g,
  9001+((g-1)%100000),
  9001+((g-1)%60),
  9001+((g+16)%60),
  (ARRAY['Traslado','Asignación','Devolución','Préstamo'])[((g-1)%4)+1],
  DATE '2024-01-01'+((g-1)%1000),
  TIME '07:00:00'+((g-1)%36000)*INTERVAL '1 second',
  (ARRAY['Completado','Pendiente','En revisión'])[((g-1)%3)+1]
FROM generate_series(1,200000) AS g;

-- 50.000 NOVEDADES. Evidencia NULL: no se crean archivos físicos.
INSERT INTO novedades_novedad
(id,elemento_id,titulo_novedad,tipo_novedad,descripcion_novedad,
 estado_novedad,fecha_novedad,evidencia_novedad)
SELECT
  9000+g,9001+((g-1)%100000),
  'Novedad de prueba '||LPAD(g::text,6,'0'),
  (ARRAY['Mantenimiento','Daño','Faltante','Inspección','Actualización'])[((g-1)%5)+1],
  'Descripción de prueba para validar novedades SICA. Registro '||g,
  (ARRAY['Abierta','En proceso','Cerrada'])[((g-1)%3)+1],
  DATE '2024-01-01'+((g-1)%1000),
  NULL
FROM generate_series(1,50000) AS g;

-- 12 TRIMESTRES: cuatro por año, durante 2024, 2025 y 2026.
INSERT INTO programacion_trimestre (id,numero_trimestre,fecha_inicio,fecha_fin,year)
SELECT
  9000+g,
  ((g-1)%4)+1,
  make_date(2024+((g-1)/4)::int,(((g-1)%4)*3)+1,1),
  (make_date(2024+((g-1)/4)::int,(((g-1)%4)*3)+1,1)
    + INTERVAL '3 months - 1 day')::date,
  2024+((g-1)/4)::int
FROM generate_series(1,12) AS g;

-- 100 USUARIOS: cuatro cuentas solicitadas + 96 usuarios demo.
-- Los cuatro roles se reutilizan; no se crean roles adicionales.
INSERT INTO usuarios
(id,password,last_login,is_superuser,username,first_name,last_name,email,
 is_staff,is_active,date_joined,tipo_documento,numero_documento,
 segundo_nombre,segundo_apellido,telefono,rol_id,intentos_fallidos,
 bloqueos_temporales,bloqueado_permanente,fecha_bloqueo,fecha_desbloqueo,
 fecha_creacion,fecha_actualizacion)
SELECT
  9000+g,
  CASE g
    WHEN 1 THEN 'pbkdf2_sha256$600000$SicaFinalSalt01$KKLiiCzDec32cb/iEFTU5m89aDsim+D0lrKEypcPSiM='
    WHEN 2 THEN 'pbkdf2_sha256$600000$SicaFinalSalt02$tpa63c4d5ZoiR1U3H5nURrIIKnckuaX35Rwbz89GPDI='
    WHEN 3 THEN 'pbkdf2_sha256$600000$SicaFinalSalt03$0aJ/1pD+08Z4+BefM1qjJCSqsJM1PbUeE0yF5iVPWII='
    WHEN 4 THEN 'pbkdf2_sha256$600000$SicaFinalSalt04$h85fiWnhtsr1WtlmJlI25Bb8hGG+34S9T0jtyh0CQos='
    ELSE 'pbkdf2_sha256$600000$SicaFinalDemoSalt$wXmG8pvDLfJYeW5iEWAoaiXaUzrLlb5tcWMv/1F+lsw='
  END,
  NULL,FALSE,
  'doc-'||CASE g
    WHEN 1 THEN '12345678900'
    WHEN 2 THEN '99999999999'
    WHEN 3 THEN '88888888888'
    WHEN 4 THEN '77777777777'
    ELSE (100000000000+g)::text
  END,
  CASE g WHEN 1 THEN 'Coordinación' WHEN 2 THEN 'Instructor'
         WHEN 3 THEN 'Director' WHEN 4 THEN 'Admin' ELSE 'Usuario'||g END,
  CASE g WHEN 1 THEN 'Académica' WHEN 2 THEN 'Prueba'
         WHEN 3 THEN 'Centro' WHEN 4 THEN 'Edificio' ELSE 'Demo' END,
  CASE g WHEN 1 THEN 'coord@sica.test'
         WHEN 2 THEN 'instructor@sica.test'
         WHEN 3 THEN 'director@sica.test'
         WHEN 4 THEN 'admin.edificio@sica.test'
         ELSE 'usuario'||g||'@sica.test' END,
  FALSE,TRUE,NOW(),'CC',
  CASE g WHEN 1 THEN '12345678900'
         WHEN 2 THEN '99999999999'
         WHEN 3 THEN '88888888888'
         WHEN 4 THEN '77777777777'
         ELSE (100000000000+g)::text END,
  'Prueba','SICA','+57 300 555 '||LPAD(g::text,4,'0'),
  CASE g WHEN 1 THEN 9001 WHEN 2 THEN 9002 WHEN 3 THEN 9003 WHEN 4 THEN 9004
         ELSE 9001+((g-1)%4) END,
  0,0,FALSE,NULL,NULL,NOW(),NOW()
FROM generate_series(1,100) AS g;

-- 15 RECUPERACIONES ficticias asociadas a usuarios existentes.
INSERT INTO recuperacion_clave
(id,usuario_id,token_hash,fecha_creacion,fecha_expiracion,usado)
SELECT 9000+g,9000+g,MD5('sica-recovery-test-'||g),
       NOW(),NOW()+INTERVAL '1 day',FALSE
FROM generate_series(1,15) AS g;

-- 2.000 PROGRAMACIONES con trimestre, ambiente y usuario existentes.
INSERT INTO programacion_programacion
(id,trimestre_id,ambiente_id,usuario_id,programa_formacion,dias_formacion,grupo,jornada)
SELECT
  9000+g,
  9001+((g-1)%12),
  9001+((g-1)%60),
  9001+((g-1)%100),
  (ARRAY[
    'Análisis y Desarrollo de Software',
    'Sistemas',
    'Mantenimiento de equipos de cómputo',
    'Electricidad industrial',
    'Electrónica',
    'Mecánica industrial',
    'Diseño e integración multimedia',
    'Gestión administrativa'
  ])[((g-1)%8)+1],
  (ARRAY['Lunes y miércoles','Martes y jueves','Lunes a viernes','Viernes y sábado'])[((g-1)%4)+1],
  'Ficha '||(2800000+g),
  (ARRAY['Mañana','Tarde','Noche'])[((g-1)%3)+1]
FROM generate_series(1,2000) AS g;

-- Ajustar secuencias para nuevos registros creados desde Django.
SELECT setval(pg_get_serial_sequence('roles','id'),9004,TRUE);
SELECT setval(pg_get_serial_sequence('usuarios','id'),9100,TRUE);
SELECT setval(pg_get_serial_sequence('recuperacion_clave','id'),9015,TRUE);
SELECT setval(pg_get_serial_sequence('ambientes_centro_formacion','id'),9001,TRUE);
SELECT setval(pg_get_serial_sequence('ambientes_sedes_centro_formacion','id'),9001,TRUE);
SELECT setval(pg_get_serial_sequence('ambientes_ambiente_formacion','id'),9060,TRUE);
SELECT setval(pg_get_serial_sequence('materiales_categoriaobjeto','id'),9012,TRUE);
SELECT setval(pg_get_serial_sequence('materiales_tipoobjeto','id'),9060,TRUE);
SELECT setval(pg_get_serial_sequence('materiales_elemento','id'),109000,TRUE);
SELECT setval(pg_get_serial_sequence('movimientos_movimiento','id'),209000,TRUE);
SELECT setval(pg_get_serial_sequence('novedades_novedad','id'),59000,TRUE);
SELECT setval(pg_get_serial_sequence('programacion_trimestre','id'),9012,TRUE);
SELECT setval(pg_get_serial_sequence('programacion_programacion','id'),11000,TRUE);

COMMIT;

-- CUENTAS DE PRUEBA:
-- Coordinación Académica: 12345678900 / sena.sica123
-- Instructor: 99999999999 / Prueba12345
-- Director de Centro: 88888888888 / DirectorSica123!
-- Admin Edificio: 77777777777 / AdminSica123!
-- Usuarios demo restantes: contraseña DemoSica2026!
-- Cambiar todas las credenciales antes de cualquier despliegue real.
