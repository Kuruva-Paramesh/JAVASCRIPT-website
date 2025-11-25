import "./array.css";

export default function ArrayTopic() {
  return (
    <>
      <div className="array-container">

        {/* Header */}
        <div className="array-header">
          <h1>JavaScript Arrays</h1>
        </div>

        {/* Section 1 */}
        <section className="array-section">
          <h2 className="array-title">▣ What is an Array in JavaScript?</h2>
          <p className="array-text">✧ An array is a collection of multiple values stored in a single variable.</p>

          <h3 className="array-subtitle">✔ Example</h3>
          <pre className="array-code">{`
let nums = [10, 20, 30, 40];
          `}</pre>

          <h2 className="array-title">🔷 Why Arrays?</h2>
          <ul className="array-list">
            <li>Store multiple values</li>
            <li>Easy to access using index</li>
            <li>Used in loops, API data, and real projects</li>
          </ul>
        </section>

        {/* Basic Operations */}
        <section className="array-section">
          <h2 className="array-title">🔶 Array Basic Operations</h2>

          <h3 className="array-subtitle">✔ 1. Access Elements</h3>
          <pre className="array-code">{`
let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[0]); 
          `}</pre>

          <h3 className="array-subtitle">✔ 2. Update Elements</h3>
          <pre className="array-code">{`
fruits[1] = "Orange";
          `}</pre>

          <h3 className="array-subtitle">✔ 3. Length</h3>
          <pre className="array-code">{`
console.log(fruits.length);
          `}</pre>
        </section>

        {/* Array Methods */}
        <section className="array-section">
          <h2 className="array-title">🌟 Important Array Methods (20+ Must Learn)</h2>

          {["push","pop","unshift","shift","includes","indexOf","slice","splice","join","concat","map","filter","reduce","forEach","find","findIndex","sort","reverse","flat","every","some"].map((method, i) => (
            <div key={i}>
              <h3 className="array-subtitle">✔ {i+1}. {method}()</h3>
              <pre className="array-code">{`// Example code for ${method} here`}</pre>
            </div>
          ))}
        </section>

        {/* Interview Tips */}
        <section className="array-section">
          <h2 className="array-title">🎯 Interview Tips</h2>
          <ul className="array-list">
            <li>splice() modifies original array</li>
            <li>slice() does NOT modify original array</li>
            <li>map(), filter(), reduce() are Higher-Order Functions</li>
            <li>includes() replaces indexOf() in modern JS</li>
            <li>sort() works as string sort unless comparison function given</li>
          </ul>
        </section>

      </div>
    </>
  );
}
