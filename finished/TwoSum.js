//Problema A — Suma de pares cercana (Two Sum generalizada)

//Dado un array de enteros nums y un entero target, devuelve true si existen dos números distintos del array cuya suma sea igual al target, o false si no.

export function twoSum(nums, target) {
  const map = new Map();

  for(let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const complement = target - num;

    if(map.has(complement)) {
      return true;
    }
    map.set(num, i);
  }

  return false;
}