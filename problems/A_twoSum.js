//PROBLEMA A — Warm-up (15 min) — Two Sum (Índices)

//Objetivo: Dado un array de enteros nums y un entero target, devuelve un array con los índices de dos números que sumen target. Asume que existe exactamente una solución y no puedes usar el mismo elemento dos veces.

export function twoSum(nums, target) {
  // Creo el mapa vacío {num: i}
  const map = new Map();

  for(let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const complement = target - num;
    // Si el complemento ya está en el mapa, significa que en una iteración anterior del bucle se encontró un número cuyo valor es exactamente complement, y guardamos su índice en el mapa. Retornamos la solución
    if(map.has(complement)) {
      return [map.get(complement), i]; // La fn map.get(complement) devuelve el índice de complement.
    }
    // Si no, guardamos éste número con su índice(clave-valor)
    map.set(num, i);
  }
  // Si no encontramos nada
  return [];
}
