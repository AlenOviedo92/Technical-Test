//Problema 2 — Palíndromo

//Escribe una función que determine si una cadena es un palíndromo (se lee igual hacia adelante y hacia atrás), ignorando espacios, mayúsculas y signos de puntuación.

export function isPalindrome(s) {
  // 1) Normalizar: quitar todo lo que no sea letra o número, y pasar a minúsculas
  const cleaned = s.replace(/[^0-9a-zA-Z]/g, '').toLowerCase();

  // 2) Preparar dos punteros para comparar desde los extremos
  let left = 0;
  let right = cleaned.length - 1;

  // 3) Recorrer mientras left < right
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;   // Si los caracteres cleaned[left] y cleaned[right] 
    }
    left++;
    right--;
  }

  // 4) Si no encontramos diferencias es palíndromo
  return true;
}