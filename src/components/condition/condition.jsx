import "./condition.css";

export default function Condition() {
  return (
    <>
      <div className="condition-container">

        {/* Header */}
        <div className="condition-header">
          <h1>JavaScript Conditional Statements</h1>
        </div>

        {/* Section 1 */}
        <section className="condition-section">
          <h2 className="condition-title">▣ What are Conditional Statements?</h2>
          <p className="condition-text">
            ✧ Conditional statements help you run different code based on different conditions.
          </p>

          <h2 className="condition-title">🔷 Types of Conditional Statements</h2>
        </section>

        {/* IF */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 1. if Statement</h3>
          <p className="condition-text">Runs a block only when the condition is TRUE.</p>
          <pre className="condition-code">{`
let age = 20;

if (age > 18) {
  console.log("Eligible");
}
          `}</pre>
        </section>

        {/* IF ELSE */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 2. if – else Statement</h3>
          <p className="condition-text">Runs one block when TRUE and another when FALSE.</p>
          <pre className="condition-code">{`
let age = 16;

if (age >= 18) {
  console.log("Eligible");
} else {
  console.log("Not Eligible");
}
          `}</pre>
        </section>

        {/* ELSE IF */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 3. else if Ladder</h3>
          <p className="condition-text">Used for multiple conditions.</p>
          <pre className="condition-code">{`
let marks = 85;

if (marks >= 90) {
  console.log("A Grade");
} else if (marks >= 75) {
  console.log("B Grade");
} else if (marks >= 50) {
  console.log("C Grade");
} else {
  console.log("Fail");
}
          `}</pre>
        </section>

        {/* Nested IF */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 4. Nested if</h3>
          <p className="condition-text">One if inside another if.</p>
          <pre className="condition-code">{`
let username = "Amy";
let password = 1234;

if (username === "Amy") {
  if (password === 1234) {
    console.log("Login");
  } else {
    console.log("Wrong");
  }
}
          `}</pre>
        </section>

        {/* SWITCH */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 5. switch Statement</h3>
          <p className="condition-text">Used for fixed number of cases.</p>
          <pre className="condition-code">{`
let day = 3;

switch(day) {
  case 1: 
    console.log("Monday"); 
  break;
  case 2: 
    console.log("Tuesday");
  break;
  case 3: 
    console.log("Wednesday"); 
  break;
  case 4: 
    console.log("Thursday");
  break;
  default: 
  console.log("Invalid Day");
}
          `}</pre>
        </section>

        {/* Ternary */}
        <section className="condition-section">
          <h3 className="condition-subtitle">✔ 6. Ternary Operator (?:)</h3>
          <p className="condition-text">Short version of if-else.</p>
          <pre className="condition-code">{`
let age = 20;
let result = (age >= 18) ?
       "Adult" 
     : 
       "Minor";

console.log(result);
          `}</pre>
        </section>

        {/* Tips */}
        <section className="condition-section">
          <h3 className="condition-subtitle">🎯 Interview Tips</h3>
          <ul className="condition-list">
            <li>Ternary is best for small decisions</li>
            <li>Switch is faster for multiple fixed conditions</li>
            <li>Nested if is used when inner check depends on outer check</li>
            <li>Use === instead of == for strict comparison</li>
          </ul>
        </section>

      </div>
    </>
  );
}
