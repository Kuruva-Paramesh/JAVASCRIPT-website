import "./objects.css";

export default function ObjectTopic() {
  return (
    <>
      <div className="obj-wrapper">

        <h1 className="obj-title">JavaScript Objects</h1>

        <div className="obj-box">
          <h2 className="obj-question">▣ What is an Object in JavaScript?</h2>
          <p className="obj-answer">
            ✧ An object is a collection of key–value pairs stored in a single variable.
          </p>

          <h3 className="obj-subtitle">✔ Example:</h3>
          <pre className="obj-code">{`
let person = {
  name: "Paramesh",
  age: 22,
  city: "Kurnool"
};
          `}</pre>
        </div>

        <div className="obj-box">
          <h2 className="obj-question">🔷 Why Objects?</h2>
          <ul className="obj-list">
            <li>Store real world data</li>
            <li>Easy to access using keys</li>
            <li>Supports methods (functions)</li>
            <li>Very important in React & APIs</li>
          </ul>
        </div>

        <div className="obj-box">
          <h2 className="obj-question">🔶 Object Basic Operations</h2>

          <h3 className="obj-subtitle">✔ 1. Access Values</h3>
          <pre className="obj-code">{`
console.log(person.name);     // Paramesh
console.log(person["age"]);   // 22
          `}</pre>

          <h3 className="obj-subtitle">✔ 2. Update Values</h3>
          <pre className="obj-code">{`
person.age = 23;
person["city"] = "Pottikonda";
          `}</pre>

          <h3 className="obj-subtitle">✔ 3. Add New Key</h3>
          <pre className="obj-code">{`
person.country = "India";
          `}</pre>

          <h3 className="obj-subtitle">✔ 4. Delete Key</h3>
          <pre className="obj-code">{`
delete person.city;
          `}</pre>
        </div>

        <div className="obj-box">
          <h2 className="obj-question">🌟 Important Object Concepts</h2>

          <h3 className="obj-subtitle">✔ Object.keys()</h3>
          <pre className="obj-code">{`
Object.keys(person); 
          `}</pre>

          <h3 className="obj-subtitle">✔ Object.values()</h3>
          <pre className="obj-code">{`
Object.values(person);
          `}</pre>

          <h3 className="obj-subtitle">✔ Object.entries()</h3>
          <pre className="obj-code">{`
Object.entries(person);
          `}</pre>

          <h3 className="obj-subtitle">✔ Object.freeze()</h3>
          <pre className="obj-code">{`
Object.freeze(obj);
          `}</pre>

          <h3 className="obj-subtitle">✔ Object.seal()</h3>
          <pre className="obj-code">{`
Object.seal(user);
          `}</pre>

          <h3 className="obj-subtitle">✔ Object.assign()</h3>
          <pre className="obj-code">{`
Object.assign({}, a, b);
          `}</pre>

          <h3 className="obj-subtitle">✔ Spread Operator (...) </h3>
          <pre className="obj-code">{`
let copy = { ...person };
          `}</pre>

          <h3 className="obj-subtitle">✔ Nested Objects</h3>
          <pre className="obj-code">{`
student.details.city;
          `}</pre>

          <h3 className="obj-subtitle">✔ Method in Object</h3>
          <pre className="obj-code">{`
userData.greet();
          `}</pre>

          <h3 className="obj-subtitle">✔ Loop (for…in)</h3>
          <pre className="obj-code">{`
for (let key in car) {
  console.log(key, car[key]);
}
          `}</pre>
        </div>

        <div className="obj-box">
          <h2 className="obj-question">🌟 Array of Objects</h2>
          <pre className="obj-code">{`
products[1].name; // Mobile
          `}</pre>
        </div>

        <div className="obj-box tip-box">
          <h2 className="obj-question">🎯 Interview Tips</h2>
          <ul className="obj-list">
            <li>Objects store data in key–value format</li>
            <li>Object.freeze() → no update</li>
            <li>Object.seal() → update allowed</li>
            <li>Spread operator helps copy objects</li>
            <li>APIs mostly return array of objects</li>
          </ul>
        </div>

      </div>
    </>
  );
}
