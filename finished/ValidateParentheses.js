//Problema B — Validar paréntesis balanceados

// Dada una cadena que contiene sólo los caracteres '(', ')', '{', '}', '[' y ']', determina si la cadena está correctamente balanceada. Es decir:
// 1.Cada paréntesis abierto debe cerrarse con el tipo correcto.
// 2.Deben cerrarse en orden correcto: el más reciente abierto debe cerrarse primero (LIFO).

export function isValidate(s) {
  //Si la longitud de la cadena es impar, no puede estar balanceado
  if(s.length % 2 === 1) return false;

  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{'
  };

  const stack = [];                                 // Inicializo la pila

  for(let i = 0; i < s.length; i++) {
    const ch = s[i];

    if(ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
      continue;
    }

    if(ch === ')' || ch === ']' || ch === '}' ) {
      if (stack.length === 0) return false;          // Si la pila está vacía, no hay apertura correspondiente

      const top = stack.pop();                       // Saco el último elemento de pila, la apertura más reciente

      if (top !== pairs[ch]) return false;           // Compruebo que dicho último elemento coincida con la apertura esperada para este cierre. pairs[ch] encuentra el caracter de apertura de ch.
      continue;
    }
  }

  return stack.length === 0;                         // Si hay aperturas sin cerrar seguirán en la pila, la cadena no está balanceada. De lo contrario return true
}
