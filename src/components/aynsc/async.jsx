import "./async1.css";

export default function AsynchronousJS() {
  return (
    <>
      <div className="async-container">

        {/* Header */}
        <div className="async-header">
          <h1>Asynchronous JavaScript</h1>
        </div>

        {/* Section 1 */}
        <section className="async-section">
          <h2 className="async-title">▣ Q: What is Asynchronous JavaScript?</h2>
          <p className="async-text">
            ✧ Ans: Asynchronous JavaScript allows code to run without blocking the main thread. 
            It helps perform tasks like API calls, timers, or events while other code continues executing.
          </p>
        </section>

        {/* Section 2 */}
        <section className="async-section">
          <h2 className="async-title">🔷 Why Asynchronous?</h2>
          <ul className="async-list">
            <li>Avoid blocking UI or main thread</li>
            <li>Handle API calls and long tasks smoothly</li>
            <li>Improves performance and user experience</li>
          </ul>
        </section>

        {/* Section 3 - Callback */}
        <section className="async-section">
          <h2 className="async-title">🔶 1. Callback Functions</h2>
          <p className="async-text">✧ Old way to handle asynchronous tasks</p>
          <pre className="async-code">{`
function fetchData(callback) {
  setTimeout(() => {
    callback("Data loaded");
  }, 2000);
}

fetchData((result) => {
  console.log(result); // Data loaded
});
          `}</pre>
          <p className="async-text">⚠️ Callback hell makes code messy and hard to debug.</p>
        </section>

        {/* Section 4 - Promises */}
        <section className="async-section">
          <h2 className="async-title">🔶 2. Promises</h2>
          <p className="async-text">✧ Modern way to handle async tasks</p>
          <pre className="async-code">{`
const promise = new Promise((resolve, reject) => {
  let success = true;
  success ? resolve("Task completed") : reject("Task failed");
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error));
          `}</pre>

          <h3 className="async-subtitle">✔ Chaining Promises</h3>
          <pre className="async-code">{`
new Promise(resolve => resolve(10))
  .then(num => num * 2)
  .then(num => num + 5)
  .then(result => console.log(result)); // 25
          `}</pre>
        </section>

        {/* Section 5 - Async/Await */}
        <section className="async-section">
          <h2 className="async-title">🔶 3. Async / Await</h2>
          <p className="async-text">✧ Makes asynchronous code look synchronous</p>

          <h3 className="async-subtitle">✔ Basic Example</h3>
          <pre className="async-code">{`
async function fetchData() {
  return "Data received";
}

fetchData().then(result => console.log(result));
          `}</pre>

          <h3 className="async-subtitle">✔ Await Example</h3>
          <pre className="async-code">{`
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("Start");
  await delay(2000);
  console.log("End");
}

run();
          `}</pre>

          <h3 className="async-subtitle">✔ Error Handling with try/catch</h3>
          <pre className="async-code">{`
async function getData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.log("Fetch error:", err.message);
  }
}
          `}</pre>

          <h3 className="async-subtitle">✔ Parallel Async Tasks</h3>
          <pre className="async-code">{`
async function fetchMultiple() {
  const [res1, res2] = await Promise.all([
    fetch("https://api.example.com/data1"),
    fetch("https://api.example.com/data2")
  ]);

  const data1 = await res1.json();
  const data2 = await res2.json();

  console.log(data1, data2);
}
          `}</pre>
        </section>

        {/* Interview Tips */}
        <section className="async-section">
          <h2 className="async-title">🎯 Interview Tips</h2>
          <ul className="async-list">
            <li>Callbacks → old method, causes callback hell</li>
            <li>Promises → cleaner, more powerful</li>
            <li>Async/Await → simplest way to handle async code</li>
            <li>Use try/catch for async/await errors</li>
            <li>Use Promise.all for parallel API calls</li>
          </ul>
        </section>

      </div>
    </>
  );
}
