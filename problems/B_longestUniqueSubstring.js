// PROBLEMA B — Strings (20 min) — Longest Substring Without Repeating Characters

// Objetivo: Dada una cadena s, devuelve la longitud del substring más largo que no contiene caracteres repetidos.

export function lengthOfLongestSubstring(s) {
  let left = 0;
  let maxLen = 0;
  let seen = new Map();                          // Mapa donde se guardarán el los caracteres con su posición {right, i}

  for(let right = 0; right < s.length; right++) {
    // Si ya vimos este caracter && El índice de dicho caracter es >= left, significa que el caracter está repetido dentro de la ventana actual
    if(seen.has(s[right]) && seen.get(s[right]) >= left) {
      left = seen.get(s[right]) + 1;             // Movemos left a la derecha del índice repetido
    }
    seen.set(s[right], right);                   // Guardo el caracter con su respectiva posición
    maxLen = Math.max(maxLen, right - left + 1); // Calculo la longitud de la ventana
  }
  return maxLen;
}