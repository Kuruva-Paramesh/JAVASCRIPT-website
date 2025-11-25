import "./introduction.css";

export default function Introduction() {
  return (
    <div className="intro-container">

      <h1 className="intro-heading">Introduction</h1>

      <div className="intro-card">
        <h4 className="intro-title">What Is JavaScript?</h4>
        <p className="intro-text">
          JavaScript (JS) is a programming language used to make websites
          interactive, dynamic, and functional.
        </p>

        <h4 className="intro-title">Example :</h4>
        <p className="intro-item">HTML → structure</p>
        <p className="intro-item">CSS → design</p>
        <p className="intro-item">JavaScript → actions + functionality</p>
      </div>

      <div className="intro-card">
        <h4 className="intro-title">🔥 What JavaScript Can Do</h4>
        <p className="intro-item">✔ Make buttons clickable</p>
        <p className="intro-item">✔ Show alerts</p>
        <p className="intro-item">✔ Validate forms</p>
        <p className="intro-item">✔ Create animations</p>
        <p className="intro-item">✔ Build games</p>
        <p className="intro-item">✔ Fetch data from servers</p>
        <p className="intro-item">✔ Build full-stack apps (with Node.js)</p>
      </div>

      <div className="intro-card">
        <h4 className="intro-title">📌 Example Code</h4>
        <p className="intro-code">console.log("Hello World");</p>
      </div>

      <div className="intro-card">
        <h4 className="intro-title">⭐ In Simple Words</h4>
        <p className="intro-item">JavaScript = Brain of the website.</p>
      </div>

    </div>
  );
}
