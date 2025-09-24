// Score of Parentheses, LeetCode 856

export function scoreOfParentheses_stack(s) {
  const stack = [0];                    // stack con un acumulador inicial, en esta pila guardo acumuladores de puntaje por cada nivel anidado.

  for(const ch of s) {
      if(ch === '(') {                  // Si encontramos '(' iniciamos un nuevo nivel anidado
        stack.push(0);                  // Empujo 0 a la pila, 0 será el acumulador para el puntaje que marque dentro de éste paréntesis abierto
      } else {                          // ch === ')' cerramos el nivel más interior
        const v = stack.pop();          // Saca de la pila el acumulador del nivel que acabamos de cerrar. v es el score que estaba dentro de esos paréntesis.
                                        // si v === 0, el paréntesis estaba vacío "()"
        const w = Math.max(2 * v, 1);   // Calcula el score del bloque
                                        // Implementación de la regla: "()" → 1, "(A)" → 2*score(A)
        stack[stack.length - 1] += w;   // stack[stack.length - 1] accede al último valor de la pila y le suma w
      }
  }

  return stack[0];
}