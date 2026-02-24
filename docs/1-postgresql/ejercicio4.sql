 -- 1. ANÁLISIS DE VOLUMEN POR ESTADO
-- Agrupamos todas las tareas para ver cómo se distribuye la carga de trabajo

SELECT

estado AS situacion,

COUNT(*) AS cantidad_total

FROM tareas

GROUP BY 1

ORDER BY 2 DESC;


-- 2. DETECCIÓN DE USUARIOS CON TAREAS VENCIDAS
-- Filtramos tareas que ya pasaron su fecha límite y no se han completado

SELECT

usuario_id,

COUNT(id) AS acumulado_vencidas

FROM tareas

WHERE fecha_limite < CURRENT_DATE

GROUP BY usuario_id

HAVING COUNT(id) >= 2

ORDER BY acumulado_vencidas DESC;


-- 3. CLASIFICACIÓN CON ETIQUETAS VISUALES

-- Usamos CASE para crear categorías legibles para un informe

SELECT

estado,

CASE

WHEN estado = 'completada' THEN ' Finalizada'

WHEN estado = 'pendiente' THEN ' Por empezar'

ELSE ' En desarrollo'

END AS estado_visual,

COUNT(*) AS recuento

FROM tareas

GROUP BY estado, estado_visual

ORDER BY recuento DESC

LIMIT 10;


-- 4. INFORME FINAL DE PRODUCTIVIDAD (VISTA)

-- Calculamos el porcentaje de éxito por usuario evitando errores matemáticos

CREATE OR REPLACE VIEW vw_resumen_productividad AS

SELECT

u.id AS uid,

u.nombre AS colaborador,

COUNT(t.id) AS total_asignadas,

-- Contabilizamos completadas con un filtro más limpio

COUNT(t.id) FILTER (WHERE t.estado = 'completada') AS hechas,

-- Contabilizamos el resto

COUNT(t.id) FILTER (WHERE t.estado <> 'completada' OR t.estado IS NULL) AS pendientes,

-- Cálculo de rendimiento porcentual

ROUND(

COALESCE(

(COUNT(t.id) FILTER (WHERE t.estado = 'completada'))::numeric /

NULLIF(COUNT(t.id), 0) * 100,

0),

2) AS ratio_exito

FROM usuarios u

LEFT JOIN tareas t ON t.usuario_id = u.id

GROUP BY u.id, u.nombre

ORDER BY ratio_exito DESC;


SELECT * FROM vw_resumen_tareas; 