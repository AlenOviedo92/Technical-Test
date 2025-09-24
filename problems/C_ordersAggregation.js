// PROBLEMA C — Híbrido Datos/Algoritmo (30 min) — Aggregation pipeline con JSON

// Objetivo: Procesa un arreglo de pedidos (orders) y devuelve:

// 1. Un map byUser con total gastado por usuario.
// 2. Un array topN con los N usuarios que gastaron más (descendente).
// 3. Un objeto dailyTotals con total por cada fecha.

// Formato de entrada
// Array de objetos { user: string, amount: number, date: string }. La fecha está en YYYY-MM-DD.

export function processOrders(orders, N) {
  let byUser = {};
  let dailyTotals = {};

  for(let order of orders) {
    // Sumar total gastado a cada usuario
    if(!byUser[order.user]) {                // Si el usuario no existe en byUser, guardamos su nombre con el total de gasto en 0. "byUser[order.user]": Accede al valor de la propiedad(clave) order.user del obj byUser
      byUser[order.user] = 0;
    }
    byUser[order.user] += order.amount;      // Si el usuario si existe en byUser, sumamos la amount al total de gasto acumulado
    // Sumar total gastado a cada día (igual que en usuario)
    if(!dailyTotals[order.date]) {           
      dailyTotals[order.date] = 0;
    }
    dailyTotals[order.date] += order.amount;
  }
  // Calcular topN
  let topN = Object.entries(byUser)             // Convierto el objeto byUser en un array de pares [clave, valor]: [["alice", 80], ["bob", 60], ["charlie", 100]]
    .map(([user, total]) => ({ user, total }))  // Devuelvo un array de objetos: [{ user: "alice", total: 80 }, { user: "bob", total: 60 }, { user: "charlie", total: 100 }]
    .sort((a, b) => b.total - a.total)          // Ordeno descendentemente el array de objetos
    .slice(0, N);                               // Solo muestro los N primeros objetos del array

  return { byUser, topN, dailyTotals };
}
