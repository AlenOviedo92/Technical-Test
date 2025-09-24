//Problema C — Mover ceros al final

//Dado un array de enteros nums, modifica el array in-place para mover todos los ceros al final, manteniendo el orden relativo de los elementos distintos de cero.

export function MoveZeros(nums) {
  if(!Array.isArray(nums)) throw new TypeError("nums must be an array");
  const n = nums.length;
  let write = 0;          // Posición donde escribiremos el siguiente elemento no cero.

  // 1) Mover todos los no-cero a la izquierda
  for(let i = 0; i < n; i++) {
    if(nums[i] !== 0) {
      nums[write] = nums[i];
      write++;
    }
  }

  // 2) Rellenar con ceros desde 'write' hasta el final
  for(let i = write; i < n; i++) {
    nums[i] = 0;
  }

  return nums;
}