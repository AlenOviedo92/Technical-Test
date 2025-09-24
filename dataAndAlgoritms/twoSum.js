//Problema 1 — Two Sum Simplificado (Calentamiento)

//Dado un array de enteros nums y un entero target, devuelve los índices de los dos números que suman el target.
export function TwoSum(nums, target) {
  const map = new Map();

  for(let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const complement = target - num;

    if(map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(num, i);
  }
}