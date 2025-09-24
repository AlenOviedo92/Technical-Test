//PROBLEMA E — SQL + Node.js (25 min) — Consulta y código de ejemplo

//Objetivo: Te dan una base de datos Postgres con tablas customers y orders. Debes:

//Escribir la consulta SQL que devuelve los top 3 clientes por gasto total en los últimos 30 días.

//(Opcional) Implementar un script Node.js con pg que ejecute la consulta y muestre resultados. Si no tienes Postgres local, basta con que tu script imprima la consulta y los placeholders; la consulta debe ser correcta.

import { Client } from "pg";

// === CONFIGURACIÓN (edita aquí para tu entorno local) ===
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'segundoia',
  password: 'Atorrante92',
  port: 5432,
});
// ========================================================

// CONSULTA SQL
const query = `
  SELECT c.id,
         c.name,
         SUM(o.amount) AS total_spent
  FROM customers c
  JOIN orders o ON c.id = o.customer_id
  WHERE o.created_at >= NOW() - INTERVAL '30 days'
  GROUP BY c.id, c.name
  ORDER BY total_spent DESC
  LIMIT 3;
`;

async function main() {
  try {
    await client.connect();
    console.log("Conectado a Postgres ✅");

    const res = await client.query(query);
    if (res.rows.length === 0) {
      console.log("No hay resultados en los últimos 30 días.");
    } else {
      console.log("Top 3 clientes por gasto en últimos 30 días:");
      res.rows.forEach((row, i) => {
        console.log(`${i + 1}. ID: ${row.id} | Nombre: ${row.name} | Total gastado: ${row.total_spent}`);
      });
    }
  } catch (err) {
    console.error("Error en la consulta:", err.message || err);
  } finally {
    await client.end();
    console.log("Conexión finalizada.");
  }
}

main();