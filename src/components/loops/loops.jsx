import "./loops.css";

export default function Loops() {
  return (
    <>
      <div className="lp-container">

        <h1 className="lp-heading">JavaScript Loops</h1>

        <div className="lp-card">
          <h2 className="lp-title">▣ What are Loops?</h2>
          <h4 className="lp-text">✧ Loops are used to repeat a block of code multiple times.</h4>

          <h2 className="lp-title">🔷 Types of Loops in JavaScript</h2>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 1. for Loop</h3>
          <h5 className="lp-text">Runs code a fixed number of times.</h5>

          <pre className="lp-code">{`
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 2. while Loop</h3>
          <h5 className="lp-text">Runs as long as the condition is TRUE.</h5>

          <pre className="lp-code">{`
let x = 1;

while (x <= 5) {
  console.log(x);
  x++;
}
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 3. do...while Loop</h3>
          <h5 className="lp-text">Runs at least one time even if the condition is FALSE.</h5>

          <pre className="lp-code">{`
let y = 1;

do {
  console.log(y);
  y++;
} while (y <= 5);
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 4. for...of Loop</h3>
          <h5 className="lp-text">
            Used for arrays → gives <b>values</b>.
          </h5>

          <pre className="lp-code">{`
let nums = [10, 20, 30];

for (let value of nums) {
  console.log(value);
}
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 5. for...in Loop</h3>
          <h5 className="lp-text">
            Used for objects → gives <b>keys</b>.
          </h5>

          <pre className="lp-code">{`
let person = { name: "Amy", age: 20 };

for (let key in person) {
  console.log(key, person[key]);
}
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 6. forEach Loop</h3>
          <h5 className="lp-text">Used with arrays — modern and simple.</h5>

          <pre className="lp-code">{`
let numbers = [1, 2, 3];

numbers.forEach(function(n) {
  console.log(n);
});
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">✔ 7. map() Loop</h3>
          <h5 className="lp-text">Creates a new array.</h5>

          <pre className="lp-code">{`
let arr = [1, 2, 3];

let d = arr.map((n) => n * 2);

console.log(d);  // [2, 4, 6]
          `}</pre>
        </div>

        <div className="lp-card">
          <h3 className="lp-title">🎯 Interview Key Points</h3>
          <h5 className="lp-text">◈ for — fixed iterations</h5>
          <h5 className="lp-text">◈ while — unknown iterations</h5>
          <h5 className="lp-text">◈ do...while — runs at least once</h5>
          <h5 className="lp-text">◈ for...of — arrays (values)</h5>
          <h5 className="lp-text">◈ for...in — objects (keys)</h5>
          <h5 className="lp-text">◈ forEach/map — modern looping</h5>
        </div>

      </div>
    </>
  );
}
