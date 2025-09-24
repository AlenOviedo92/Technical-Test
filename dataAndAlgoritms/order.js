//Problema 3 — Ordenar por Frecuencia

//Dado un array de enteros, ordena los números en función de su frecuencia de aparición (de mayor a menor). Si dos números tienen la misma frecuencia, ordénalos en orden ascendente.
export function order(nums) {
  // 1) Contar frecuencias
  const frequency = new Map();                          // frequency = {num: frequency}

  for(const num of nums) {
    frequency.set(num, (frequency.get(num) || 0) + 1);  // freq.get(num) devuelve la frecuencia actual (o undefined si no existe).
  }
  console.log(frequency);
  // 2) Convertir a array de pares [[num, count], ...]
  const entries = Array.from(frequency.entries());
  console.log(entries);

  // 3) Ordeno por frecuencia descendente y por número ascendente si empatan
  entries.sort((a, b) => {                              // a y b son dos elementos del array entries: [num, count]
    const countA = a[1], countB = b[1];                 // Extragigo las frecuencias(count) de cada par
    const numA = a[0], numB = b[0];                     // Extraigo los num de cada par

    // 1ra prioridad: frecuencia (descendente)
    if(countA !== countB) return countB - countA;       // Si las frecuencias son diferentes ordeno descendentemente
    // 2da prioridad: valor numérico (ascendente)
    return numA - numB;                                 // SI las frecuencias son iguales, ordeno ascendentemente por entero(num)
  });

  // 4) Reconstruir resultado expandiendo cada par según su frecuencia
  const result = [];                                    // Aquí se van pusheando los enteros finalmente ordenados
  console.log(entries);
  for (const [num, count] of entries) {
    for (let i = 0; i < count; i++) result.push(num);
  }

  return result;
}