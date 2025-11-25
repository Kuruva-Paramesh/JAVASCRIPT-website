import "./event.css";

export default function EventLoop() {
  return (
    <>
      <div className="el-container">

        {/* Main Heading */}
        <div className="el-header">
          <h1>JavaScript Event Loop</h1>
        </div>

        {/* Section 1 */}
        <section className="el-section">
          <h2 className="el-title">▣ Q: What is the Event Loop in JavaScript?</h2>
          <p className="el-text">
            ✧ Ans: The Event Loop is a mechanism that allows JavaScript to perform
            non-blocking operations, even though it is single-threaded. It manages
            asynchronous callbacks using queues and executes them when the call
            stack becomes empty.
          </p>
        </section>

        {/* Section 2 */}
        <section className="el-section">
          <h2 className="el-title">🔷 Key Concepts</h2>
          <ul className="el-list">
            <li>JavaScript is single-threaded (one call stack)</li>
            <li>Call Stack – where functions are executed</li>
            <li>Web APIs – handle async operations like setTimeout, fetch</li>
            <li>Callback Queue – stores async callbacks</li>
            <li>Event Loop – pushes callbacks to the stack when it's empty</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="el-section">
          <h2 className="el-title">🔶 Example: Asynchronous Behavior</h2>
          <pre className="el-code">{`
console.log("Start");

setTimeout(() => {
  console.log("Timeout finished");
}, 0);

console.log("End");

// Output:
// Start
// End
// Timeout finished
          `}</pre>
          <p className="el-text">
            ✔ Even with 0ms delay, the callback waits in the queue until the stack is empty.
          </p>
        </section>

        {/* Section 4 */}
        <section className="el-section">
          <h2 className="el-title">🔷 Microtasks vs Macrotasks</h2>
          <ul className="el-list">
            <li>Macrotasks – setTimeout, setInterval, setImmediate</li>
            <li>Microtasks – Promises, process.nextTick (Node.js)</li>
          </ul>
          <pre className="el-code">{`
console.log("Start");

setTimeout(() => console.log("setTimeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("End");

// Output:
// Start
// End
// Promise
// setTimeout
          `}</pre>
          <p className="el-text">
            ✔ Microtasks run before macrotasks, even with 0ms delay.
          </p>
        </section>

        {/* Section 5 */}
        <section className="el-section">
          <h2 className="el-title">🔷 Why Event Loop Matters</h2>
          <ul className="el-list">
            <li>Enables asynchronous programming</li>
            <li>Prevents UI blocking in browsers</li>
            <li>Essential for Promises, async/await, callbacks</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="el-section">
          <h2 className="el-title">🎯 Interview Tips</h2>
          <ul className="el-list">
            <li>Understand stack → web APIs → queue → event loop flow</li>
            <li>Know microtask vs macrotask priority</li>
            <li>Be ready to predict async execution order</li>
            <li>Event Loop is a very common interview topic</li>
          </ul>
        </section>

      </div>
    </>
  );
}
