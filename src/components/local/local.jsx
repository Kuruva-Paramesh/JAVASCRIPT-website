import "./local.css";

export default function LocalStorage() {
  return (
    <>
      <div className="ls-container">

        <h1 className="ls-header">JavaScript LocalStorage</h1>

        <div className="ls-section">
          <h2 className="ls-title">▣ What is LocalStorage in JavaScript?</h2>
          <h4 className="ls-desc">
            ✧ LocalStorage is a web storage API that allows you to store key-value
            pairs in the browser. Data persists even after the browser is closed
            or the page is refreshed.
          </h4>
        </div>

        <div className="ls-section">
          <h2 className="ls-title">🔷 Key Points</h2>
          <ul className="ls-list">
            <li>Stores data in key-value format</li>
            <li>Data persists until manually removed</li>
            <li>Storage limit: approx. 5MB</li>
            <li>Only strings can be stored (use JSON.stringify/parse for objects)</li>
          </ul>
        </div>

        <div className="ls-section">
          <h2 className="ls-title">🔶 1. Set Item</h2>
          <pre className="ls-code">{`
localStorage.setItem("name", "Amy");
localStorage.setItem("age", "20");
          `}</pre>

          <h2 className="ls-title">🔶 2. Get Item</h2>
          <pre className="ls-code">{`
console.log(localStorage.getItem("name")); // "Amy"
console.log(localStorage.getItem("age"));  // "20"
          `}</pre>

          <h2 className="ls-title">🔶 3. Remove Item</h2>
          <pre className="ls-code">{`
localStorage.removeItem("age");
console.log(localStorage.getItem("age")); // null
          `}</pre>

          <h2 className="ls-title">🔶 4. Clear All</h2>
          <pre className="ls-code">{`
localStorage.clear();
console.log(localStorage.getItem("name")); // null
          `}</pre>

          <h2 className="ls-title">🔶 5. Store Objects</h2>
          <pre className="ls-code">{`
const user = { name: "Amy", age: 20 };
localStorage.setItem("user", JSON.stringify(user));

const storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser.name); // Amy
          `}</pre>
        </div>

        <div className="ls-section">
          <h2 className="ls-title">🎯 Interview Tips</h2>
          <ul className="ls-list">
            <li>localStorage stores only string data</li>
            <li>Data persists even after closing the browser</li>
            <li>sessionStorage clears data on tab/browser close</li>
            <li>Avoid storing sensitive data (not secure)</li>
            <li>Used for storing user settings, theme, tokens, preferences</li>
          </ul>
        </div>

      </div>
    </>
  );
}
