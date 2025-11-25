import "./call.css";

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
            It lets the program perform tasks like fetching data, timers, or events while
            other code continues executing.
          </p>
        </section>

        {/* Section 2 */}
        <section className="async-section">
          <h2 className="async-title">🔷 Why Asynchronous?</h2>
          <ul className="async-list">
            <li>Avoid blocking the UI or main thread</li>
            <li>Handle API calls, timers, and events efficiently</li>
            <li>Execute long-running tasks without freezing the page</li>
          </ul>
        </section>

        {/* Section 3 – Callback */}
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
          <h3>⚠️ Problem:</h3>
          <p className="async-text1">
            Nested callbacks lead to “callback hell” → code becomes hard to read.
          </p>
        </section>

        {/* Section 4 – Promises */}
        <section className="async-section">
          <h2 className="async-title">🔶 2. Promises</h2>
          <p className="async-text">✧ Modern way to handle asynchronous tasks</p>
          <pre className="async-code">{`
const promise = new Promise((resolve, reject) => {
  let success = true;
  if(success) resolve("Task completed");
  else reject("Task failed");
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error));
          `}</pre>

          <h3>✔ Chaining Promises</h3>
          <pre className="async-code">{`
new Promise(resolve => resolve(10))
  .then(num => num * 2)
  .then(num => num + 5)
  .then(result => console.log(result)); // 25
          `}</pre>
        </section>

        {/* Section 5 – Async/Await */}
        <section className="async-section">
          <h2 className="async-title">🔶 3. Async / Await</h2>
          <p className="async-text">✧ Makes asynchronous code look synchronous</p>

          <h3>✔ Basic Example</h3>
          <pre className="async-code">{`
async function fetchData() {
  return "Data received";
}

fetchData().then(result => console.log(result));
          `}</pre>

          <h3>✔ Await Example</h3>
          <pre className="async-code">{`
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("Start");
  await delay(2000);
  console.log("End");
}
          `}</pre>

          <h3>✔ Error Handling with try/catch</h3>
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

          <h3>✔ Parallel Async Tasks</h3>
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
            <li>Callback → old style</li>
            <li>Promises → cleaner, chainable</li>
            <li>Async/Await → simple & readable</li>
            <li>Always use try/catch</li>
            <li>Use Promise.all for parallel tasks</li>
          </ul>
        </section>

      </div>
    </>
  );
}
