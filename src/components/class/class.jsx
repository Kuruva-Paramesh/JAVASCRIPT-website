import "./class.css";

export default function ClassObjects() {
  return (
    <>
      <div className="class-container">

        {/* Header */}
        <div className="class-header">
          <h1>JavaScript Classes & Objects</h1>
        </div>

        {/* Section 1 */}
        <section className="class-section">
          <h2 className="class-title">▣ Q: What are Classes and Objects in JavaScript?</h2>
          <p className="class-text">
            ✧ Ans: Classes are templates used to create objects. 
            Objects are instances of classes containing properties and methods.
          </p>
        </section>

        {/* Why Classes */}
        <section className="class-section">
          <h2 className="class-title">🔷 Why Classes?</h2>
          <ul className="class-list">
            <li>Reusable blueprint to create multiple objects</li>
            <li>Encapsulates properties and methods</li>
            <li>Supports Object-Oriented Programming (OOP)</li>
          </ul>
        </section>

        {/* Creating Classes & Objects */}
        <section className="class-section">
          <h2 className="class-title">🔶 Creating Classes and Objects</h2>

          <h3 className="class-subtitle">✔ 1. Class Syntax</h3>
          <pre className="class-code">{`
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return "Hello, " + this.name;
  }
}
          `}</pre>

          <h3 className="class-subtitle">✔ 2. Creating Objects (Instances)</h3>
          <pre className="class-code">{`
const p1 = new Person("Paramesh", 22);
const p2 = new Person("Amy", 20);

console.log(p1.name);     // Paramesh
console.log(p2.greet());  // Hello, Amy
          `}</pre>

          <h3 className="class-subtitle">✔ 3. Object Properties & Methods</h3>
          <pre className="class-code">{`
console.log(p1.age);  // Access property
p1.greet();           // Call method
          `}</pre>

          <h3 className="class-subtitle">✔ 4. Static Methods</h3>
          <pre className="class-code">{`
class MathUtil {
  static square(x) {
    return x * x;
  }
}

console.log(MathUtil.square(5)); // 25
          `}</pre>

          <h3 className="class-subtitle">✔ 5. Inheritance (extends)</h3>
          <pre className="class-code">{`
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name + " makes a sound";
  }
}

class Dog extends Animal {
  speak() {
    return this.name + " barks";
  }
}

const d = new Dog("Tommy");
console.log(d.speak()); // Tommy barks
          `}</pre>

          <h3 className="class-subtitle">✔ 6. Getters and Setters</h3>
          <pre className="class-code">{`
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }

  set setWidth(w) {
    this.width = w;
  }
}

const rect = new Rectangle(5, 10);
console.log(rect.area); // 50
rect.setWidth = 20;
console.log(rect.area); // 200
          `}</pre>

          <h3 className="class-subtitle">✔ 7. Private Fields (#)</h3>
          <pre className="class-code">{`
class Person {
  #ssn; // private property
  constructor(name, ssn) {
    this.name = name;
    this.#ssn = ssn;
  }

  getSSN() {
    return this.#ssn;
  }
}

const p = new Person("Amy", 12345);
console.log(p.getSSN()); // 12345
// console.log(p.#ssn); // ❌ Error: private field
          `}</pre>
        </section>

        {/* Interview Tips */}
        <section className="class-section">
          <h2 className="class-title">🎯 Interview Tips</h2>
          <ul className="class-list">
            <li>Classes are syntactic sugar over constructor functions</li>
            <li>"extends" enables inheritance</li>
            <li>Static methods belong to the class, not objects</li>
            <li>Getters & setters control property access</li>
            <li>Private fields (#) hide sensitive data</li>
          </ul>
        </section>

      </div>
    </>
  );
}
