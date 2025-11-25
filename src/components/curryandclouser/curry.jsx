import "./curry.css";

export default function CurryClosure() {
  return (
    <>
      <div className="curry-container">

        {/* Header */}
        <div className="curry-header">
          <h1>Closure & Currying in JavaScript</h1>
        </div>

        {/* Section 1 */}
        <section className="curry-section">
          <h2 className="curry-title">▣ What is a Closure in JavaScript?</h2>
          <p className="curry-text">
            ✧ Ans: A closure is a function that has access to its own scope, the
            outer function’s scope, and the global scope, even after the outer
            function has finished executing.
          </p>

          <h3 className="curry-subtitle">✔ Example of Closure</h3>
          <pre className="curry-code">{`
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  }
}

const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
          `}</pre>

          <h4 className="curry-subtitle">🔷 Key Points</h4>
          <ul className="curry-list">
            <li>Inner function “remembers” outer variables</li>
            <li>Useful for data encapsulation and private variables</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="curry-section">
          <h2 className="curry-title">▣ What is Currying in JavaScript?</h2>
          <p className="curry-text">
            ✧ Ans: Currying is a technique of transforming a function with
            multiple arguments into a sequence of functions each taking a single
            argument.
          </p>

          <h3 className="curry-subtitle">✔ Example of Currying</h3>
          <pre className="curry-code">{`
function mull(a) {
  return function(b) {
    return a * b;
  }
}

const mulby = mull(2);
console.log(mulby(5)); // 10

// Using arrow function
const A = a => (b)=> a * b;
console.log(A(3)(4)); // 12
          `}</pre>

          <h4 className="curry-subtitle">🔷 Key Points</h4>
          <ul className="curry-list">
            <li>Useful for creating reusable, specialized functions</li>
            <li>Helps in functional programming style</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="curry-section">
          <h2 className="curry-title">🎯 Interview Tips</h2>
          <ul className="curry-list">
            <li>Closures are used for data privacy and memoization</li>
            <li>Currying transforms multi-parameter functions into chainable single-parameter functions</li>
            <li>Both concepts are widely asked in JavaScript interviews</li>
            <li>Understanding closures helps in async programming and callbacks</li>
            <li>Currying helps in partial application and cleaner code</li>
          </ul>
        </section>

      </div>
    </>
  );
}
