import "./errorHandling.css";

export default function ErrorHandling() {
  return (
    <>
      <div className="error-container">

        {/* Header */}
        <div className="error-header">
          <h1>JavaScript Error Handling</h1>
        </div>

        {/* Section 1 */}
        <section className="error-section">
          <h2 className="error-title">▣ What is Error Handling in JavaScript?</h2>
          <p className="error-text">
            ✧ Error handling is the process of responding to runtime errors in a controlled way, 
            preventing program crashes and providing useful feedback.
          </p>

          <h2 className="error-title">🔷 Why Error Handling?</h2>
          <ul className="error-list">
            <li>Prevent your application from crashing</li>
            <li>Provide meaningful messages to users</li>
            <li>Debug and log errors effectively</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="error-section">
          <h2 className="error-title">🔶 1. try...catch</h2>
          <p className="error-text">✧ Used to catch runtime errors</p>

          <pre className="error-code">{`
try {
  let result = riskyOperation();
  console.log(result);
} catch (error) {
  console.log("Error:", error.message);
}
          `}</pre>

          <h3 className="error-subtitle">✔ Example</h3>
          <pre className="error-code">{`
try {
  let x = y + 1; 
  // y is not defined
} catch (err) {
  console.log("Caught an error:", err.message); 
}
          `}</pre>
        </section>

        {/* Section 3 */}
        <section className="error-section">
          <h2 className="error-title">🔶 2. finally</h2>
          <p className="error-text">✧ Block that always runs regardless of error</p>

          <pre className="error-code">{`
try {
   console.log("Try-executed");
} catch(err) {
  console.log("Error:", err);
} finally {
  console.log("always");
}
          `}</pre>
        </section>

        {/* Section 4 */}
        <section className="error-section">
          <h2 className="error-title">🔶 3. throw</h2>
          <p className="error-text">✧ Manually throw custom errors</p>

          <pre className="error-code">{`
function checkAge(age) {
  if(age < 18) {
    throw("come after age 18");
  }
  return "Access granted";
}

try {
  console.log(checkAge(15));
} catch(err) {
  console.log(err.message);
}
          `}</pre>
        </section>

        {/* Section 5 */}
        <section className="error-section">
          <h2 className="error-title">🔶 4. Error Types</h2>
          <ul className="error-list">
            <li>SyntaxError – Mistyped code</li>
            <li>ReferenceError – Invalid reference to variable</li>
            <li>TypeError – Invalid operation on data type</li>
            <li>RangeError – Value out of range</li>
            <li>EvalError – Error in eval() function (rare)</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="error-section">
          <h2 className="error-title">🔶 5. Using Async/Await with try/catch</h2>
          <pre className="error-code">{`
async function fetchData() {
  try {
    const response = await fetch("https:api");
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.log(err.message);
  }
}

fetchData();
          `}</pre>
        </section>

        {/* Section 7 */}
        <section className="error-section">
          <h2 className="error-title">🎯 Interview Tips</h2>
          <ul className="error-list">
            <li>Always validate input and handle potential errors</li>
            <li>Use try/catch for both sync & async code</li>
            <li>finally block is great for cleanup tasks</li>
            <li>Custom errors improve debugging</li>
            <li>Knowing error types helps resolve issues faster</li>
          </ul>
        </section>

      </div>
    </>
  );
}
