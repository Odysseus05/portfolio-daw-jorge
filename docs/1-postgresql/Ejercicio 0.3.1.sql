   -- 1. CREAMOS LA TABLA "TAREAS" 
   -- DEFINIMOS LA TABLA QUE ALMACENARA LAS ACTIVIDADES VINCULADAS A CADA USUARIO
CREATE TABLE IF NOT EXISTS tareas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(180) NOT NULL,
  descripcion TEXT,
  estado VARCHAR(20) NOT NULL DEFAULT 'pendiente',
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_limite DATE,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE
);
  -- 2. INSERCION DE DATOS DE PRUEBA 
  -- AÑADIMOS TAREAS REALES PARA VERIFICAR QUE LAS RELACIONES FUNCIONAN 
INSERT INTO tareas (titulo, descripcion, estado, fecha_limite, usuario_id) VALUES
  ('Preparar presentación', 'Revisar diapositivas', 'en_progreso', CURRENT_DATE + INTERVAL '2 days', 2),
  ('Revisar pull requests', 'Validar MR pendientes', 'pendiente', CURRENT_DATE + INTERVAL '1 day', 1),
  ('Planificar roadmap', 'Objetivos del próximo mes', 'pendiente', NULL, 3),
  ('Actualizar documentación', 'Sincronizar README', 'completada', CURRENT_DATE - INTERVAL '1 day', 2);
  -- 3. VISTA: TAREAS CON INFORMACION DEL PROPIETARIO
  -- ESTA VISTA UNA LAS DOS TABLAS PARA VER QUIEN ES EL RESPONSABLE DE CADA TAREA
CREATE OR REPLACE VIEW vw_tareas_con_propietario as
SELECT
  t.id,
  t.titulo,
  t.estado,
  t.fecha_creacion,
  t.fecha_limite,
  u.id AS usuario_id,
  u.nombre AS usuario_nombre,
  u.email AS usuario_email
FROM tareas t
JOIN usuarios u ON u.id = t.usuario_id;
  -- 4. VISTA: RESUMEN DE ESTADOS POR USUARIO
  -- GENERAMOS UN CONTEO DE CUANTAS TAREAS TIENE CADA USUARIO SEGUN SU ESTADO 
CREATE OR REPLACE VIEW vw_resumen_tareas AS
SELECT
    u.nombre AS usuario,
    t.estado AS estado_tarea,
    COUNT(*) AS cantidad
FROM usuarios u
LEFT JOIN tareas t ON t.usuario_id = u.id
GROUP BY 1, 2
ORDER BY u.nombre ASC;


SELECT * FROM vw_tareas_con_propietario;

SELECT * FROM vw_resumen_tareas;
