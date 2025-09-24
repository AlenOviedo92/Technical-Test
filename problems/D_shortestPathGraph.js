//PROBLEMA D — Grafos (20 min) — Shortest Path (unweighted) entre nodos

//Objetivo: Dado un grafo no dirigido representado por una lista de aristas edges: [ [u,v], ... ], calcula el número mínimo de aristas entre start y end. Si no hay camino, devuelve -1.

export function shortestPath(edges, start, end) {
  if (start === end) return 0;

  // 1) Construir lista de adyacencia (Map desde nodo -> array de vecinos)
  const adj = new Map();
  for (const [u, v] of edges) {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push(v);
    adj.get(v).push(u); // porque el grafo es NO dirigido
  }

  // Si alguno de los nodos no existe en el grafo, no hay camino
  if (!adj.has(start) || !adj.has(end)) return -1;

  // 2) BFS con cola (implementada con array + head para eficiencia en pop)
  const queue = [start];
  let head = 0;
  const visited = new Set([start]);
  const dist = new Map([[start, 0]]);

  while (head < queue.length) {
    const node = queue[head++];
    const d = dist.get(node);
    const neighbors = adj.get(node) || [];

    for (const nb of neighbors) {
      if (!visited.has(nb)) {
        visited.add(nb);
        dist.set(nb, d + 1);
        if (nb === end) return d + 1; // encontramos end: distancia mínima
        queue.push(nb);
      }
    }
  }

  // Si agotamos la cola sin encontrar end -> no hay camino
  return -1;
}