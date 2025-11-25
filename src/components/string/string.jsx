import "./string.css";

export default function StringTopic() {
  return (
    <>
      <div className="js-wrapper">

        <h1 className="js-heading">JavaScript Strings</h1>

        <div className="js-card">
          <h2 className="js-title">What is a String in JavaScript?</h2>
          <h4 className="js-note">A string is a sequence of characters used to represent text in JavaScript.</h4>

          <h2 className="js-title">Creating Strings</h2>
          <h5 className="js-note">Single quotes: 'Hello'</h5>
          <h5 className="js-note">Double quotes: "World"</h5>
          <h5 className="js-note">Template literals: `Hello ${name}`</h5>
        </div>

        <div className="js-card">
          <h2 className="js-title">Common String Methods</h2>

          <h3 className="js-title">1. length</h3>
          <pre className="js-code">{`
let str = "Hello";
console.log(str.length); // 5
          `}</pre>

          <h3 className="js-title">2. toUpperCase() & toLowerCase()</h3>
          <pre className="js-code">{`
let str = "Hello";
console.log(str.toUpperCase());
console.log(str.toLowerCase());
          `}</pre>

          <h3 className="js-title">3. charAt() & charCodeAt()</h3>
          <pre className="js-code">{`
let str = "Hello";
console.log(str.charAt(1));
console.log(str.charCodeAt(1));
          `}</pre>

          <h3 className="js-title">4. indexOf() & lastIndexOf()</h3>
          <pre className="js-code">{`
let str = "Hello World";
console.log(str.indexOf("o"));
console.log(str.lastIndexOf("o"));
          `}</pre>

          <h3 className="js-title">5. slice(), substring(), substr()</h3>
          <pre className="js-code">{`
let str = "Hello World";
console.log(str.slice(0,5));
console.log(str.substring(0,5));
console.log(str.substr(6,5));
          `}</pre>

          <h3 className="js-title">6. includes(), startsWith(), endsWith()</h3>
          <pre className="js-code">{`
let s = "hi-bye";
console.log(s.includes("hi"));
console.log(s.startsWith("h"));
console.log(s.endsWith("bye"));
          `}</pre>

          <h3 className="js-title">7. trim() & split()</h3>
          <pre className="js-code">{`
let str = "   Hello World   ";
console.log(str.trim());
console.log(str.split(" "));
          `}</pre>

          <h3 className="js-title">8. replace() & replaceAll()</h3>
          <pre className="js-code">{`
let s = "Hello w";
console.log(s.replace("W","J"));
console.log(s.replaceAll("l","*"));
          `}</pre>

          <h3 className="js-title">9. Template Literals</h3>
          <pre className="js-code">{`
let name = "Amy";
let greeting = \`Hello,\${name}!\`;
console.log(greeting);
          `}</pre>

          <h3 className="js-title">10. padStart / padEnd</h3>
          <pre className="js-code">{`
let str = "5";
console.log(str.padStart(3,"0"));
console.log(str.padEnd(3,"0"));
          `}</pre>

          <h3 className="js-title">11. repeat()</h3>
          <pre className="js-code">{`
let str = "Hi! ";
console.log(str.repeat(3));
          `}</pre>
        </div>

        <div className="js-card">
          <h2 className="js-title">Interview Tips</h2>
          <h5 className="js-note">Strings are immutable in JavaScript</h5>
          <h5 className="js-note">Template literals simplify string building</h5>
          <h5 className="js-note">includes(), startsWith(), endsWith() are modern JS methods</h5>
          <h5 className="js-note">split() converts strings to arrays</h5>
          <h5 className="js-note">replaceAll() introduced in ES2021</h5>
        </div>

      </div>
    </>
  );
}
