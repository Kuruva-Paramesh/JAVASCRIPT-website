import "./json.css";

export default function JSONTopic() {
  return (
    <>
      <div className="json-container">

        {/* Heading */}
        <div className="json-header">
          <h1>JSON in JavaScript</h1>
        </div>

        {/* Section 1 */}
        <section className="json-section">
          <h2 className="json-title">▣ Q: What is JSON in JavaScript?</h2>
          <p className="json-text">
            ✧ Ans: JSON (JavaScript Object Notation) is a lightweight format for storing and
            exchanging data. It is easy for humans to read and write, and easy for machines
            to parse and generate.
          </p>
        </section>

        {/* Section 2 */}
        <section className="json-section">
          <h2 className="json-title">🔷 Key Points</h2>
          <ul className="json-list">
            <li>JSON is a string format for representing objects and arrays</li>
            <li>Keys must be strings wrapped in double quotes</li>
            <li>Values can be: string, number, boolean, null, object, array</li>
            <li>JSON is commonly used for API data exchange</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="json-section">
          <h2 className="json-title">🔶 1. JSON Syntax Example</h2>
          <pre className="json-code">{`
{
  "name": "Amy",
  "age": 20,
  "isStudent": true,
  "skills": ["JavaScript", "React"],
  "address": {
    "city": "Kurnool",
    "country": "India"
  }
}
          `}</pre>
        </section>

        {/* Section 4 */}
        <section className="json-section">
          <h2 className="json-title">🔶 2. Convert JS Object to JSON (Stringify)</h2>
          <pre className="json-code">{`
const user = { name: "Amy", age: 20 };
const jsonData = JSON.stringify(user);
console.log(jsonData); // '{"name":"Amy","age":20}'
          `}</pre>
        </section>

        {/* Section 5 */}
        <section className="json-section">
          <h2 className="json-title">🔶 3. Convert JSON to JS Object (Parse)</h2>
          <pre className="json-code">{`
const jsonData = '{"name":"Amy","age":20}';
const user = JSON.parse(jsonData);
console.log(user.name); // Amy
console.log(user.age);  // 20
          `}</pre>
        </section>

        {/* Section 6 */}
        <section className="json-section">
          <h2 className="json-title">🔶 4. Working with Arrays in JSON</h2>
          <pre className="json-code">{`
const users = [
  { name: "Amy", age: 20 },
  { name: "Bob", age: 25 }
];
const jsonArray = JSON.stringify(users);
console.log(jsonArray);

const parsedArray = JSON.parse(jsonArray);
console.log(parsedArray[1].name); // Bob
          `}</pre>
        </section>

        {/* Section 7 */}
        <section className="json-section">
          <h2 className="json-title">🎯 Interview Tips</h2>
          <ul className="json-list">
            <li>JSON.stringify() – converts JS object/array to JSON string</li>
            <li>JSON.parse() – converts JSON string back to JS object/array</li>
            <li>JSON keys must be double-quoted strings</li>
            <li>JSON is widely used in API requests and responses</li>
            <li>Avoid using functions or undefined in JSON (not allowed)</li>
          </ul>
        </section>

      </div>
    </>
  );
}
