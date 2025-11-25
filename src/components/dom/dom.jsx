import "./dom.css";

export default function DOMManipulation() {
  return (
    <>
      <div className="dom-container">

        {/* Header */}
        <div className="dom-header">
          <h1>DOM Manipulation</h1>
        </div>

        {/* Section 1 */}
        <section className="dom-section">
          <h2 className="dom-title">▣ What is DOM Manipulation in JavaScript?</h2>
          <p className="dom-text">
            ✧ Ans: DOM (Document Object Model) manipulation means changing HTML elements, attributes, or styles using JavaScript.
          </p>
        </section>

        {/* Section 2 */}
        <section className="dom-section">
          <h2 className="dom-title">🔷 Why DOM Manipulation?</h2>
          <ul className="dom-list">
            <li>Dynamically update web page content</li>
            <li>Respond to user events (click, hover, input)</li>
            <li>Create interactive websites</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="dom-section">
          <h2 className="dom-title">🔶 Common DOM Methods</h2>

          <h3 className="dom-subtitle">✔ 1. Access Elements</h3>
          <pre className="dom-code">{`
// By ID
const heading = document.getElementById("title");

// By Class
const items = document.getElementsByClassName("item");

// By Tag
const paragraphs = document.getElementsByTagName("p");

// Query Selectors
const firstItem = document.querySelector(".item");
const allItems = document.querySelectorAll(".item");
          `}</pre>

          <h3 className="dom-subtitle">✔ 2. Change Content</h3>
          <pre className="dom-code">{`
heading.innerText = "Hello World!";
heading.innerHTML = "<span>New Content</span>";
          `}</pre>

          <h3 className="dom-subtitle">✔ 3. Change Style</h3>
          <pre className="dom-code">{`
heading.style.color = "blue";
heading.style.fontSize = "30px";
          `}</pre>

          <h3 className="dom-subtitle">✔ 4. Add / Remove / Toggle Class</h3>
          <pre className="dom-code">{`
heading.classList.add("active");
heading.classList.remove("active");
heading.classList.toggle("highlight");
          `}</pre>

          <h3 className="dom-subtitle">✔ 5. Create New Element</h3>
          <pre className="dom-code">{`
const newDiv = document.createElement("div");
newDiv.innerText = "I am a new div";
document.body.appendChild(newDiv);
          `}</pre>

          <h3 className="dom-subtitle">✔ 6. Remove Element</h3>
          <pre className="dom-code">{`
const oldDiv = document.getElementById("old");
oldDiv.remove();
          `}</pre>

          <h3 className="dom-subtitle">✔ 7. Event Listeners</h3>
          <pre className="dom-code">{`
const button = document.getElementById("btn");
button.addEventListener("click", function() {
  alert("Button Clicked!");
});
          `}</pre>

          <h3 className="dom-subtitle">✔ 8. Input Value</h3>
          <pre className="dom-code">{`
const input = document.getElementById("name");
console.log(input.value);
input.value = "New Value";
          `}</pre>

          <h3 className="dom-subtitle">✔ 9. DOM Traversing</h3>
          <pre className="dom-code">{`
const list = document.querySelector("ul");
console.log(list.children);      
console.log(list.parentNode);    
console.log(list.firstElementChild);
console.log(list.lastElementChild);
          `}</pre>

          <h3 className="dom-subtitle">✔ 10. Set / Get Attributes</h3>
          <pre className="dom-code">{`
const img = document.querySelector("img");
img.setAttribute("src", "newImage.png");
console.log(img.getAttribute("src"));
          `}</pre>
        </section>

        {/* Section 4 */}
        <section className="dom-section">
          <h2 className="dom-title">🎯 Interview Tips</h2>
          <ul className="dom-list">
            <li>getElementById / querySelector — most used</li>
            <li>innerText vs innerHTML — innerHTML supports tags</li>
            <li>classList.toggle useful for show/hide features</li>
            <li>Use addEventListener instead of inline onclick</li>
            <li>DOM Traversing helps with nested structures</li>
          </ul>
        </section>

      </div>
    </>
  );
}
