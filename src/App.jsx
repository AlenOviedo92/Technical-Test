import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import { twoSum } from '../problems/A_twoSum'
// import { lengthOfLongestSubstring } from '../problems/B_longestUniqueSubstring'
// import { processOrders } from '../problems/C_ordersAggregation'
// import { shortestPath } from '../problems/D_shortestPathGraph'
// import { TwoSum } from '../dataAndAlgoritms/twoSum'
// import { isPalindrome } from '../dataAndAlgoritms/palindrome'
// import { order } from '../dataAndAlgoritms/order'
// import { maxSlidingWindow } from '../dataAndAlgoritms/slidingWindow'
// import { twoSum } from '../finished/TwoSum'
// import { isValidate } from '../finished/ValidateParentheses'
// import { MoveZeros } from '../finished/MoveZerosToEnd'
// import { LongestConsecutiveSequence } from '../finished/LongestConsecutiveSequence'
// import { scoreOfParentheses_stack } from '../segundoIA/scoreParentheses'
// import { minSubarrayLength } from '../segundoIA/minSubarrayLength'
import { mangoWays } from '../segundoIA/mangoWays'

function App() {
  const [count, setCount] = useState(0)
  //PROBLEMA A
  // console.log(twoSum([2, 7, 11, 15], 9));
  // console.log(twoSum([2, 7, 11, 15, 17], 17));
  // console.log(twoSum([2, 7, 11, 15, 17], 19));
  // console.log(twoSum([2, 7, 11, 15, 17], 4));

  //PROBLEMA B
  // console.log(lengthOfLongestSubstring('abcabcbb'));
  // console.log(lengthOfLongestSubstring('bbbbb'));
  // console.log(lengthOfLongestSubstring('pwwkew'));
  // console.log(lengthOfLongestSubstring('osesnos'));

  //PROBLEMA C
  // console.log(processOrders([
  //   { user: "alice", amount: 50, date: "2025-09-01" },
  //   { user: "bob", amount: 20, date: "2025-09-01" },
  //   { user: "alice", amount: 30, date: "2025-09-02" },
  //   { user: "bob", amount: 40, date: "2025-09-02" },
  //   { user: "charlie", amount: 100, date: "2025-09-02" }
  // ], 1));

  //PROBLEMA D
  // console.log(shortestPath([["A","B"],["B","C"],["C","D"],["A","E"]], "E", "D"));

  //DATA AND ALGORITMS
  //A. 
  // console.log(TwoSum([2, 7, 11, 15], 26));

  //B.
  // console.log(isPalindrome("A man, a plan, a canal: Panama"));
  // console.log(isPalindrome(""));
  // console.log(isPalindrome("Alen Oviedo"));
  // console.log(isPalindrome("Oso."));
  // console.log(isPalindrome("Anita lava la tina"));

  //C.
  // console.log(order([4,4,1,2,2,2,3]));

  //D.
  // console.log(maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3));

  //FINISHED

  //A)
  // console.log(twoSum([1, 4, 6, 8], 10));
  // console.log(twoSum([3, 1, 5], 9));

  //B)
  // console.log(isValidate("()[]{}"));
  // console.log(isValidate("([{}])"));
  // console.log(isValidate("(]"));
  // console.log(isValidate("([)]"));
  // console.log(isValidate(""));

  //C)
  // console.log(MoveZeros([0,1,0,3,12]));

  //D)
  // console.log(LongestConsecutiveSequence([100, 4, 200, 1, 3, 2]));
  // console.log(LongestConsecutiveSequence([0,3,7,2,5,8,4,6,0,1]));

  //SEGUNDO IA
  // 1)
  // console.log(scoreOfParentheses_stack("(()(()))"));
  // console.log(scoreOfParentheses_stack("()()"));
  // console.log(scoreOfParentheses_stack("()"));
  // console.log(scoreOfParentheses_stack("(()())"));

  // 2)
  // console.log(minSubarrayLength(5, [1, 13, 5, 8, 2]));

  // 3)
  console.log(mangoWays(4, [2, 1, 6, 4]));
  console.log(mangoWays(3, [1, 2, 3]));
  console.log(mangoWays(5, [5, 5, 5, 5, 5]));

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
