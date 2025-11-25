import "./function.css";

export default function JSFunctions() {
  return (
    <>
      <div className="func-container">

        {/* Main Heading */}
        <div className="func-header">
          <h1>JavaScript Functions</h1>
        </div>

        {/* Section 1 */}
        <section className="func-section">
          <h2 className="func-title">▣ What is a Function?</h2>
          <p className="func-text">
            ✧ A function is a reusable block of code used to perform a specific task.
          </p>

          <h3>✔ Why Functions?</h3>
          <ul className="func-list">
            <li>Reusability</li>
            <li>Clean code</li>
            <li>Reduces repetition</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="func-section">
          <h2 className="func-title">🔷 Types of Functions in JavaScript</h2>

          <h3>✔ 1. Normal Function</h3>
          <pre className="func-code">{`
function greet() {
  console.log("Hello Amy");
}
greet();
          `}</pre>

          <h3>✔ 2. Function with Parameters</h3>
          <pre className="func-code">{`
function add(a, b) {
  return a + b;
}
console.log(add(10, 20)); // 30
          `}</pre>

          <h3>✔ 3. Function Expression</h3>
          <pre className="func-code">{`
const sub = function(a, b) {
  return a - b;
};
console.log(sub(20, 5)); // 15
          `}</pre>

          <h3>✔ 4. Arrow Function (ES6)</h3>
          <pre className="func-code">{`
const mul = (a, b) => a * b;
console.log(mul(4, 5)); // 20
          `}</pre>

          <h3>✔ 5. Arrow Function (Short Form)</h3>
          <pre className="func-code">{`
const square = n => n * n;
console.log(square(6)); // 36
          `}</pre>

          <h3>✔ 6. Anonymous Function</h3>
          <pre className="func-code">{`
setTimeout(function() {
  console.log("I am anonymous");
}, 1000);
          `}</pre>

          <h3>✔ 7. Callback Function</h3>
          <pre className="func-code">{`
function greet(name) {
  console.log("Hello " + name);
}
function user(callback) {
  callback("Amy");
}
user(greet);
          `}</pre>

          <h3>✔ 8. Higher-Order Function</h3>
          <pre className="func-code">{`
function higherOrder() {
  return function() {
    console.log("Inside returned function");
  };
}
const fun = higherOrder();
fun();
          `}</pre>

          <h3>✔ 9. IIFE</h3>
          <pre className="func-code">{`
(function() {
  console.log("I am IIFE");
})();
          `}</pre>

          <h3>✔ 10. Constructor Function</h3>
          <pre className="func-code">{`
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const p1 = new Person("Amy", 20);
console.log(p1);
          `}</pre>

          <h3>✔ 11. Rest Parameter</h3>
          <pre className="func-code">{`
function sum(...nums) {
  return nums.reduce((a, b) => a + b);
}
console.log(sum(1, 2, 3, 4));
          `}</pre>

          <h3>✔ 12. Default Parameters</h3>
          <pre className="func-code">{`
function welcome(name = "Guest") {
  console.log("Hello " + name);
}
welcome();
welcome("Amy");
          `}</pre>
        </section>

        {/* Section 3 */}
        <section className="func-section">
          <h2 className="func-title">🎯 Interview Tips</h2>
          <ul className="func-list">
            <li>Arrow functions don't have their own "this"</li>
            <li>Function declarations are hoisted</li>
            <li>Function expressions are NOT hoisted</li>
            <li>Higher-order functions are used in map(), filter(), reduce()</li>
            <li>Callbacks are used in async programming</li>
          </ul>
        </section>

      </div>
    </>
  );
}
