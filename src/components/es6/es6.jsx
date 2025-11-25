import "./es6.css";

export default function ES6Features() {
  return (
    <>
      <div className="es6-container">

        {/* Main Heading */}
        <div className="es6-header">
          <h1>ES6 Features</h1>
        </div>

        {/* Section 1 */}
        <section className="es6-section">
          <h2 className="es6-title">▣ Q: What is ES6 in JavaScript?</h2>
          <p className="es6-text">
            ✧ Ans: ES6 (ECMAScript 2015) introduced modern syntax and features to make 
            JavaScript cleaner, shorter, and more powerful.
          </p>
        </section>

        {/* Section 2 */}
        <section className="es6-section">
          <h2 className="es6-title">🔷 Why ES6?</h2>
          <ul className="es6-list">
            <li>Cleaner syntax</li>
            <li>Block-scoped variables (let, const)</li>
            <li>Arrow functions for shorter code</li>
            <li>Modules for better organization</li>
            <li>Template literals, default params, destructuring, classes, and more</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="es6-section">
          <h2 className="es6-title">🔶 Key ES6 Features</h2>

          <h3>✔ 1. let and const</h3>
          <pre className="es6-code">{`
let x = 10;
const y = 20;
          `}</pre>

          <h3>✔ 2. Arrow Functions</h3>
          <pre className="es6-code">{`
const add = (a, b) => a + b;
console.log(add(2,3)); // 5
          `}</pre>

          <h3>✔ 3. Template Literals</h3>
          <pre className="es6-code">{`
let name = "Amy";
let message = \`Hello, \${name}!\`;
console.log(message);
          `}</pre>

          <h3>✔ 4. Default Parameters</h3>
          <pre className="es6-code">{`
function greet(name = "Guest") {
  console.log("Hello " + name);
}
greet();
greet("Paramesh");
          `}</pre>

          <h3>✔ 5. Destructuring</h3>
          <pre className="es6-code">{`
// Array Destructuring
let arr = [1, 2, 3];
let [a, b, c] = arr;

// Object Destructuring
let person = { name: "Amy", age: 22 };
let { name, age } = person;
          `}</pre>

          <h3>✔ 6. Spread Operator (...)</h3>
          <pre className="es6-code">{`
let arr1 = [1,2];
let arr2 = [3,4];
let merged = [...arr1, ...arr2];
          `}</pre>

          <h3>✔ 7. Rest Parameters</h3>
          <pre className="es6-code">{`
function sum(...numbers) {
  return numbers.reduce((a,b)=>a+b,0);
}
console.log(sum(1,2,3,4));
          `}</pre>

          <h3>✔ 8. Enhanced Object Literals</h3>
          <pre className="es6-code">{`
let name = "Amy";
let age = 22;

let person = { 
  name, 
  age, 
  greet() { return "Hello"; } 
};
          `}</pre>

          <h3>✔ 9. Classes</h3>
          <pre className="es6-code">{`
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    return "Hello " + this.name;
  }
}

const p = new Person("Paramesh", 22);
console.log(p.greet());
          `}</pre>

          <h3>✔ 10. Modules (import/export)</h3>
          <pre className="es6-code">{`
export const pi = 3.14;
import { pi } from "./math.js";
          `}</pre>

          <h3>✔ 11. Promises</h3>
          <pre className="es6-code">{`
const p = new Promise((resolve, reject) => {
  let success = true;
  success ? resolve("Done") : reject("Error");
});

p.then(msg => console.log(msg))
 .catch(err => console.log(err));
          `}</pre>
        </section>

        {/* Section 4 */}
        <section className="es6-section">
          <h2 className="es6-title">🎯 Interview Tips</h2>
          <ul className="es6-list">
            <li>Prefer let/const over var</li>
            <li>Arrow functions do not have their own "this"</li>
            <li>Template literals simplify string building</li>
            <li>Destructuring and spread operator reduce code</li>
            <li>Classes and Promises are used widely in React</li>
          </ul>
        </section>

      </div>
    </>
  );
}
