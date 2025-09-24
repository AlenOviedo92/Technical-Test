//Problema D — Longest Consecutive Sequence

//Dado un array no ordenado de enteros nums, devuelve la longitud de la secuencia consecutiva más larga (números consecutivos enteros, en cualquier orden en el array).

export function LongestConsecutiveSequence(nums) {
  if (nums.length === 0) return 0;  // 0) Caso borde: array vacío, no hay secuencias

  const set = new Set(nums);        // 1) Guardar todos los enteros en un HansSet
  console.log(set);
  let longest = 0;

  for(let num of set) {
    if(!set.has(num - 1)) {         // 2) Solo empezar si num es el inicio de una secuencia, es decir, si num-1 no existe en el set
      let current = num;            // Inicializamos la secuencia con ese número
      let length = 1;

      while(set.has(current + 1)) { // 3) Extender la secuencia hacia adelante, mientras exista un siguiente consecutivo.
        current++;
        length++;
      }

      longest = Math.max(longest, length);  // Actualizo el máximo
    }
  }

  return longest;
}