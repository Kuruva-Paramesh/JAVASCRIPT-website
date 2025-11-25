import "./promises.css";

export default function PromisesAsync() {
  return (
    <>
      <div className="async-container">

        <h1 className="async-title">JavaScript Promises & Async/Await</h1>

        <div className="async-card">
          <h2 className="async-heading">▣ Q: What are Promises in JavaScript?</h2>
          <p className="async-text">
            ✧ Ans: A Promise represents the eventual completion or failure of an asynchronous operation.
          </p>
        </div>

        <div className="async-card">
          <h2 className="async-heading">🔷 Why Promises?</h2>
          <p className="async-text">➤ Cleaner handling of async operations</p>
          <p className="async-text">➤ Avoids callback hell</p>
          <p className="async-text">➤ Supports chaining</p>
          <p className="async-text">➤ Works well with async/await</p>
        </div>

        <div className="async-card">
          <h2 className="async-heading">🔶 Promise Syntax</h2>
          <pre className="code-block">{`
const promise = new Promise((resolve, reject) => {
  let success = true;
  success ? resolve("Task completed") : reject("Task failed");
});
          `}</pre>
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Using then() and catch()</h3>
          <pre className="code-block">{`
promise
  .then(result => console.log(result))
  .catch(error => console.log(error));
          `}</pre>
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Chaining Promises</h3>
          <pre className="code-block">{`
new Promise(resolve => resolve(10))
  .then(num => num * 2)
  .then(num => num + 5)
  .then(result => console.log(result)); // 25
          `}</pre>
        </div>

        <div className="async-card">
          <h2 className="async-heading">🔷 Async/Await</h2>
          <p className="async-text">✧ Async/Await makes asynchronous code look synchronous.</p>
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Basic Syntax</h3>
          <pre className="code-block">{`
async function fetchData() {
  return "Data received";
}
fetchData().then(res => console.log(res));
          `}</pre>
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Using Await</h3>
          <pre className="code-block">{`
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
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Error Handling with try/catch</h3>
          <pre className="code-block">{`
async function getData() {
  try {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}
          `}</pre>
        </div>

        <div className="async-card">
          <h3 className="async-heading">✔ Multiple Async Calls (Promise.all)</h3>
          <pre className="code-block">{`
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
        </div>

        <div className="async-card">
          <h2 className="async-heading">🎯 Interview Tips</h2>
          <p className="async-text">◈ Promises avoid nested callbacks</p>
          <p className="async-text">◈ Async/Await gives cleaner syntax</p>
          <p className="async-text">◈ Always use try/catch for async/await</p>
          <p className="async-text">◈ Promise.all executes tasks in parallel</p>
          <p className="async-text">◈ fetch() returns a Promise</p>
        </div>

      </div>
    </>
  );
}
