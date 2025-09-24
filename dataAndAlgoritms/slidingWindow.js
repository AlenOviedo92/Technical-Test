// Problema 4 — Ventana Deslizante (Sliding Window)

// Dado un array de enteros arr y un número k, encuentra el máximo en cada subarray contiguo(ventana) de tamaño k.

export function maxSlidingWindow (arr, k) {
  if(!Array.isArray(arr) || arr.length === 0 || k <= 0) return [];

  const n = arr.length;                             // Longitud del arr
  if(k > n) return [];                              // Si la ventana ingresada k sobrepasa el arr.length, return []

  const result = [];                                // Vble dónde guardaré la respuesta del ejercicio

  for (let start = 0; start <= n - k; start++) {    // Para que la ventana k no sobrepase el array: "El último índice de la ventana <= El último índice del arr" start + k - 1 <= n - 1
    let windowMax = -Infinity;                      // Inicializamos windowMax con -Infinity para que cualquier número real del array sea mayor inicialmente.
    for (let j = start; j < start + k; j++ ) {      // Recorro los k elementos de la ventana
      if (arr[j] > windowMax) {
        windowMax = arr[j];                         // Nuevo máximo para la ventana actual
      }
    }
    result.push(windowMax);                         // Luego de recorrer los k elementos de la ventana actual, agrego su maímo al resultado
  }

  return result;
}