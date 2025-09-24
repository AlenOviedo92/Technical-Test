// You are given an array of integers, weights where each integer in the array represents the weight of a mango. You find the number of ways in which one mango can be removed from the list, such that the sum of weights of the mangoes at the even positions(posiciones pares) and the sum of weights of mangoes at the odd positions(posiciones impares) in the resulting list, are equal. 
// 1. The first line of input contains an integer. 
// 2. The next line contains a single line of space separated integers.

// NOTA: Las posiciones pares e impares se cuentan después de remover un mango. Si quito un mango los índices de los que siguien cambian
// Calcular cuantas formas existen de remover un mango de la lista y que se cumpla: suma de mangos en posiciones pares = suma de mangos en pocisiones impares
export function mangoWays(numOfElements, inputArray) {
  // Calculo sumas totales en índices pares e impares
  let evenSumTotal = 0;
  let oddSumTotal = 0;

  for(let i = 0; i < numOfElements; i++) {
    if(i % 2 === 0) {
      evenSumTotal += inputArray[i];
    } else {
      oddSumTotal += inputArray[i];
    }
  }

  // Recorro inputArray y mantengo las sumas de la izquierda
  let ways = 0;
  let leftEven = 0;
  let leftOdd = 0;

  for(let i = 0; i < numOfElements; i++) {
    const mango = inputArray[i];              // mango es el peso de elemento eliminado

    // Calculo rightEven y rightOdd (elementos > i) antes de quitar inputArray[i]
    const rightEven = evenSumTotal - leftEven - (i % 2 === 0 ? mango : 0);
    const rightOdd = oddSumTotal - leftOdd - (i % 2 !== 0 ? mango : 0);

    // Luego de quitar inputArray[i] los elementos de la derecha cambian de paridad
    const newEven = leftEven + rightOdd;
    const newOdd = leftOdd + rightEven;

    if(newEven === newOdd) ways++;

    // 3.c) actualizar leftEven/leftOdd para la próxima iteración (i+1)
    if (i % 2 === 0) leftEven += mango;
    else leftOdd += mango;
  }

  return ways;
}