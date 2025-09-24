PROBLEMA F — Diseño corto (10 min) — Sistema de alertas simples Objetivo. Redacta en máximo 10–15 líneas: 

Un endpoint REST para crear/consultar alertas. 
Un esquema DB mínimo (tabla) para guardar alertas. 
Estrategia simple para detectar un evento anómalo (por ejemplo, detecta si la suma de ventas en la última hora supera 3× el promedio de la última semana). 
Qué métricas/observability mínimas pondrías (2 ítems).

SOLUCION

Endpoints:
POST /alerts  { name, condition: JSON, window_seconds, threshold, multiplier, channels } -> 201
GET  /alerts?active=true  -> lista reglas; GET /alerts/:id -> detalle.

DB (mínimo):
alerts(id PK, name TEXT, condition JSONB, window_seconds INT, multiplier NUMERIC, channels JSONB, is_active BOOL, last_triggered_at TIMESTAMPTZ, created_at TIMESTAMPTZ);

Estrategia de detección (simple):
Job cron cada minuto: calcular sum_last_hour = SUM(amount WHERE created_at >= now()-interval '1 hour'); avg_hourly = AVG(hourly sums over last 7 days); disparar si sum_last_hour > multiplier * avg_hourly; actualizar last_triggered_at y aplicar cool_down.

Delivery & dedupe:
Notificar por channels (webhook/email/Slack); usar last_triggered_at + cool_down para evitar reenvíos; agrupar notifs por ventana si hay múltiples reglas.

Observability (mínimo):
1) alert_rate (alerts/minute)  2) detection_latency (ingest → alert) — exportar a Prometheus y logs JSON estructurados.
