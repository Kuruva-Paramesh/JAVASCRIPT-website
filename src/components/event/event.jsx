import "./event.css";

export default function EventsTopic() {
  return (
    <>
      <div className="ev-container">

        {/* Main Heading */}
        <div className="ev-header">
          <h1>JavaScript Events</h1>
        </div>

        {/* Section 1 */}
        <section className="ev-section">
          <h2 className="ev-title">▣ Q: What are JavaScript Events?</h2>
          <p className="ev-text">
            ✧ Ans: Events are actions or occurrences that happen in the browser,
            which JavaScript can detect and respond to.
          </p>
        </section>

        {/* Section 2 */}
        <section className="ev-section">
          <h2 className="ev-title">🔷 Why Events?</h2>
          <ul className="ev-list">
            <li>Respond to user actions (click, hover, input, submit)</li>
            <li>Make websites interactive</li>
            <li>Dynamically update content without reloading the page</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="ev-section">
          <h2 className="ev-title">🔶 Common Event Types</h2>

          <h3>✔ Mouse Events</h3>
          <pre className="ev-code">{`
click      → User clicks an element
dblclick   → User double-clicks
mouseover  → Mouse enters element
mouseout   → Mouse leaves element
mousemove  → Mouse moves within element
mousedown  → Mouse button pressed
mouseup    → Mouse button released
          `}</pre>

          <h3>✔ Keyboard Events</h3>
          <pre className="ev-code">{`
keydown    → Key is pressed down
keyup      → Key is released
keypress   → Key is pressed (deprecated)
          `}</pre>

          <h3>✔ Form Events</h3>
          <pre className="ev-code">{`
submit     → Form is submitted
focus      → Input field focused
blur       → Input field lost focus
change     → Input value changed
input      → User types in input field
          `}</pre>

          <h3>✔ Window Events</h3>
          <pre className="ev-code">{`
load       → Page fully loaded
resize     → Window resized
scroll     → Window scrolled
unload     → Page unloaded
          `}</pre>
        </section>

        {/* Section 4 */}
        <section className="ev-section">
          <h2 className="ev-title">🔶 Adding Event Listeners</h2>

          <h3>✔ Inline Event</h3>
          <pre className="ev-code">{`
<button onclick="alert('Clicked!')">Click Me</button>
          `}</pre>

          <h3>✔ Using DOM element in JS</h3>
          <pre className="ev-code">{`
const btn = document.getElementById("myBtn");
btn.addEventListener("click", function() {
  alert("Button Clicked!");
});
          `}</pre>

          <h3>✔ Multiple Events on Same Element</h3>
          <pre className="ev-code">{`
btn.addEventListener("mouseover", function() {
  btn.style.backgroundColor = "yellow";
});
btn.addEventListener("mouseout", function() {
  btn.style.backgroundColor = "";
});
          `}</pre>
        </section>

        {/* Section 5 */}
        <section className="ev-section">
          <h2 className="ev-title">🔶 Event Object</h2>
          <p className="ev-text">
            Every event handler receives an <strong>event object</strong>.
          </p>
          <pre className="ev-code">{`
const input = document.getElementById("name");
input.addEventListener("input", function(event) {
  console.log(event.target.value);
});
          `}</pre>

          <h2 className="ev-title">🔶 Event Propagation</h2>
          <ul className="ev-list">
            <li>Bubbling → Event travels from child → parent</li>
            <li>Capturing → Event travels from parent → child</li>
          </ul>
          <pre className="ev-code">{`
element.addEventListener("click", function(e) {
  e.stopPropagation(); // stops bubbling
});
          `}</pre>
        </section>

        {/* Section 6 */}
        <section className="ev-section">
          <h2 className="ev-title">🎯 Interview Tips</h2>
          <ul className="ev-list">
            <li>Always use addEventListener instead of inline events</li>
            <li>Understand bubbling vs capturing</li>
            <li>Use event.target to get the triggered element</li>
            <li>Use e.preventDefault() to stop default browser behavior</li>
            <li>Most used events: click, input, submit, keydown, mouseover</li>
          </ul>
        </section>

      </div>
    </>
  );
}
