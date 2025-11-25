import "./operator.css";

export default function Operators() {
  return (
    <>
      <div className="op-container">

        <h1 className="op-header">JavaScript Operators</h1>
        <h2 className="op-subtitle">▣ Q: How many types of Operators in JavaScript?</h2>
        <h4 className="op-desc">✧ Ans: JavaScript operators are divided into 3 categories:</h4>

        {/* SECTION 1 */}
        <div className="op-card">
          <h3 className="op-title">🔷 1. Unary Operators</h3>
          <ul className="op-list">
            <li>++ (Increment)</li>
            <li>-- (Decrement)</li>
            <li>! (Logical NOT)</li>
            <li>typeof</li>
            <li>delete</li>
          </ul>
        </div>

        {/* SECTION 2 */}
        <div className="op-card">
          <h3 className="op-title">🔷 2. Binary Operators</h3>
          <ul className="op-list">
            <li>Arithmetic: + , - , * , / , % , **</li>
            <li>Assignment: = , += , -= , *= , /=</li>
            <li>Comparison: == , === , &gt; , &lt; , != , !==</li>
            <li>Logical: && , ||</li>
            <li>Bitwise: &amp; , | , ^ , &lt;&lt; , &gt;&gt; , &gt;&gt;&gt;</li>
            <li>String: + (Concatenate strings)</li>
          </ul>
        </div>

        {/* SECTION 3 */}
        <div className="op-card">
          <h3 className="op-title">🔷 3. Ternary Operator</h3>
          <pre className="op-code">{`
condition ? value1 : value2

let age = 20;
let status = (age >= 18) ? 
"Adult" 
: 
"Minor";
          `}</pre>
        </div>

      </div>
    </>
  );
}
