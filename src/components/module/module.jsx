import "./module.css";

export default function Modules() {
  return (
    <>
      <div className="mod-container">

        <div className="mod-card">

          <h1 className="mod-heading">Modules</h1>

          <h2 className="mod-title">▣ Q: What are JavaScript Modules?</h2>
          <p className="mod-text">
            Modules allow you to split your code into reusable files and import/export functionalities.
            This helps in organizing code and avoids global scope pollution.
          </p>

          <hr className="mod-line" />

          <h2 className="mod-title">🔷 1. Exporting</h2>
          <p className="mod-text">✧ Export lets you share variables, functions, or classes from a module.</p>

          <h3 className="mod-subtitle">✔ Named Export</h3>
          <pre className="mod-code">{`
  // math.js
  export const add = (a, b) => a + b;
  export const subtract = (a, b) => a - b;
          `}</pre>

          <h3 className="mod-subtitle">✔ Default Export</h3>
          <pre className="mod-code">{`
  // greet.js
  export default function greet(name) {
    return \`Hello, \${name}!\`;
  }
          `}</pre>

          <h2 className="mod-title">🔶 2. Importing</h2>
          <p className="mod-text">✧ Import lets you use exported code in another file.</p>

          <h3 className="mod-subtitle">✔ Import Named Exports</h3>
          <pre className="mod-code">{`
  import { add, subtract } from "./math.js";
  console.log(add(5,3));      // 8
  console.log(subtract(5,3)); // 2
          `}</pre>

          <h3 className="mod-subtitle">✔ Import Default Export</h3>
          <pre className="mod-code">{`
  import greet from "./greet.js";
  console.log(greet("Amy")); // Hello, Amy!
          `}</pre>

          <h3 className="mod-subtitle">✔ Import All as Object</h3>
          <pre className="mod-code">{`
  import * as MathFuncs from "./math.js";
  console.log(MathFuncs.add(2,3)); // 5
  console.log(MathFuncs.subtract(2,3)); // -1
          `}</pre>

          <hr className="mod-line" />

          <h2 className="mod-title">🔷 3. Benefits of Modules</h2>
          <ul className="mod-list">
            <li>➤ Clean code organization</li>
            <li>➤ Reusable code</li>
            <li>➤ Avoids global scope pollution</li>
            <li>➤ Perfect for large projects</li>
          </ul>

          <hr className="mod-line" />

          <h2 className="mod-title">🎯 Interview Tips</h2>
          <ul className="mod-list">
            <li>◈ Default export → only one per file</li>
            <li>◈ Named exports → multiple exports</li>
            <li>◈ Use <b>import * as alias</b> to import all exports</li>
            <li>◈ Works natively in modern browsers (type="module")</li>
          </ul>

        </div>
      </div>
    </>
  );
}
