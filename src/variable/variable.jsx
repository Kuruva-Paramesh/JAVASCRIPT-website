import "./variable.css";

export default function Variable() { 
    return (
        <div className="var-container">

            <div className="var-card">
                <h1 className="heading">JavaScript Variables</h1>

                <div className="card">
                    <h4 className="card-title">▣ Q: What is a Variable?</h4>
                    <p>✧ A variable is a container used to store data.</p>
                    <p>✺ Variable = <b>Name</b> + <b>Value</b></p>
                </div>

                <div className="card">
                    <h4 className="card-title">✻ let age = 20;</h4>
                    <p>➤ <b>age</b> → variable</p>
                    <p>➤ <b>20</b> → value</p>
                </div>

                <h3 className="sub-heading">⍟ Types of Variables in JavaScript</h3>

                <div className="card">
                    <h4 className="card-title">1. ✦✦✦ var</h4>
                    <ul>
                        <li>✔ Old keyword</li>
                        <li>✔ Function-scoped</li>
                        <li>✔ Redeclaration allowed</li>
                        <li>✔ Hoisting allowed</li>
                        <li className="bad">❌ Not recommended now</li>
                    </ul>
                </div>

                <div className="card">
                    <h4 className="card-title">2. ✦✦✦ let</h4>
                    <ul>
                        <li>✔ Block-scoped</li>
                        <li>✔ Value can change</li>
                        <li>✔ Mostly used</li>
                        <li className="bad">❌ Redeclaration NOT allowed</li>
                        <li className="bad">❌ Hoisting NOT allowed</li>
                    </ul>
                </div>

                <div className="card">
                    <h4 className="card-title">3. ✦✦✦ const</h4>
                    <ul>
                        <li>✔ Block-scoped</li>
                        <li>✔ Value cannot change</li>
                        <li>✔ Best for constant values</li>
                        <li className="bad">❌ Redeclaration NOT allowed</li>
                        <li className="bad">❌ Hoisting NOT allowed</li>
                    </ul>
                </div>

                <div className="card">
                    <h4 className="card-title">✅ Examples:</h4>
                    <p>❖ var name = "Amy";</p>
                    <p>❖ let city = "Kurnool";</p>
                    <p>❖ const country = "India";</p>
                </div>
            </div>

        </div>
    );
}
