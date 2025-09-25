// Given an array A, find the size of the smallest subarray such that it contains at least one occurrence of the maximum value of the array and at least one occurrence of the minimum value of the array. A subarray is a contiguous part of the array. 
// 1. The fist line is the number of elements in the array. 
// 2. The second line contains space-separated array elements.

export function minSubarrayLength(n, arr) {
  // Primero encuentro el min y el max globales
  let min = arr[0];
  let max = arr[0];

  for(let i = 0; i < n; i++) {
    if(arr[i] > max) {
      max = arr[i];
    }

    if(arr[i] < min) {
      min = arr[i];
    }
  }

  if(min === max) return 1;                                 // Si max = min, la longitud del subarray más pequeño que contine min y max es 1

  // Busco el subarray mas corto que contenga min y max
  // Defino lasMin y lastMax para guardar las últimas posiciones(índices) donde vimos un max y un min
  let lastMin = -1;
  let lastMax = -1;
  let smallestLength = Infinity;                            // Para guardar la longitud mínima encontrada, inicializo smallestLength en un número infinitamente grande

  for(let i = 0; i < n; i++) {
    if(arr[i] === min) {
      lastMin = i;                                          // Cada vez que encuentro un min
      if(lastMax !== -1) {                                  // Reviso si ya he visto un max. Si lastMax !== -1 ya vi un max
        const length = i - lastMax + 1;                     // Calculo la longitud entre lastMax y i. Dado [a..b] su longitud = b - a + 1.
        smallestLength = Math.min(smallestLength, length);
      }
    }

    if(arr[i] === max) {
      lastMax = i;                                          // Cada vez que encuentro un max
      if(lastMin !== -1) {                                  // Reviso si ya he visto un min. Si lastMin !== -1 ya vi un min
        const length = i - lastMin + 1;                     // Calculo la longitud entre lastMin y i
        smallestLength = Math.min(smallestLength, length);
      }
    }
  }

  return smallestLength === Infinity ? 0: smallestLength;
}
