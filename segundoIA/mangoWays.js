// You are given an array of integers, weights where each integer in the array represents the weight of a mango. You find the number of ways in which one mango can be removed from the list, such that the sum of weights of the mangoes at the even positions(posiciones pares) and the sum of weights of mangoes at the odd positions(posiciones impares) in the resulting list, are equal. 
// 1. The first line of input contains an integer. 
// 2. The next line contains a single line of space separated integers.

// NOTA: Las posiciones pares e impares se cuentan después de remover un mango. Si quito un mango los índices de los que siguien cambian
// Calcular cuantas formas existen de remover un mango de la lista y que se cumpla: suma de mangos en posiciones pares = suma de mangos en pocisiones impares

export function mangoWays(numOfElements, inputArray) {
  // Calculo sumas totales en índices pares e impares del array original
  let evenSumTotal = 0;
  let oddSumTotal = 0;

  for(let i = 0; i < numOfElements; i++) {
    if(i % 2 === 0) {                         // Para índices pares
      evenSumTotal += inputArray[i];
    } else {                                  // Para índices impares
      oddSumTotal += inputArray[i];
    }
  }

  // Al quitar el elemento en la posición i, los elementos a la izquierda de i mantienen su paridad y los de la derecha cambian su paridad
  // Recorro inputArray y mantengo las sumas de la izquierda
  let ways = 0;
  let leftEven = 0;
  let leftOdd = 0;

  for(let i = 0; i < numOfElements; i++) {
    const mango = inputArray[i];              // mango es el peso de elemento eliminado

    // Calculo rightEven y rightOdd (elementos > i) ANTES DE QUITAR inputArray[i]
    const rightEven = evenSumTotal - leftEven - (i % 2 === 0 ? mango : 0);  // Suma de elmentos a la derecha de i, los cuales en el array original tenían índices pares
    const rightOdd = oddSumTotal - leftOdd - (i % 2 !== 0 ? mango : 0);     // Suma de elmentos a la derecha de i, los cuales en el array original tenían índices impares

    // LUEGO DE QUITAR "mango" los elementos de la derecha cambian de paridad
    const newEven = leftEven + rightOdd;      // Nuevos pares   = suma pares izquierda + suma impares(originales) derecha
    const newOdd = leftOdd + rightEven;       // Nuevos impares = suma impares izquierda + suma pares(originales) derecha

    if(newEven === newOdd) ways++;

    // Actualizar leftEven/leftOdd para la próxima iteración (i+1)
    if (i % 2 === 0) leftEven += mango;       // Si i es par, actualizo leftEven
    else leftOdd += mango;                    // Si i es impar, actualizo leftOdd
  }

  return ways;
}
