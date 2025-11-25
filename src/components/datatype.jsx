import "./datatype.css";

export default function Datatype() {
    return (
        <>
            <div className="dt-container">

                <h1 className="dt-heading">DATA-TYPE'S</h1>

                <div className="dt-card">
                    <h4 className="dt-title">▣ Q: What are JavaScript Data Types?</h4>
                    <h5 className="dt-text">✧ Ans: JavaScript has 7 primitive and 3 non-primitive data types.</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">🔷 Primitive (7)</h4>
                    <h5 className="dt-text">➤ String, Number, Boolean, Undefined, Null, Symbol, BigInt</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">🔶 Non-Primitive (3)</h4>
                    <h5 className="dt-text">➤ Object, Array, Function</h5>
                </div>

                <h3 className="dt-subtitle">⍟ JavaScript has two main categories of data types:</h3>

                <h2 className="dt-title2">🔷 1. Primitive Data Types (7 Types)</h2>
                <h5 className="dt-text">Primitive means simple and cannot be modified directly.</h5>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 1. String</h4>
                    <h5 className="dt-text">Stores text</h5>
                    <h5 className="dt-text">Example: "Amy", 'Hello'</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 2. Number</h4>
                    <h5 className="dt-text">Stores integers + decimals</h5>
                    <h5 className="dt-text">Example: 10, 3.14</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 3. Boolean</h4>
                    <h5 className="dt-text">true or false</h5>
                    <h5 className="dt-text">Example: true, false</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 4. Undefined</h4>
                    <h5 className="dt-text">Variable declared but no value assigned</h5>
                    <h5 className="dt-text">Example: let x; // undefined</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 5. Null</h4>
                    <h5 className="dt-text">Represents empty value</h5>
                    <h5 className="dt-text">let y = null;</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 6. Symbol</h4>
                    <h5 className="dt-text">Unique values (used in advanced JS)</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 7. BigInt</h4>
                    <h5 className="dt-text">Used for very large integers</h5>
                    <h5 className="dt-text">Example: let big = 12345678901234567890n;</h5>
                </div>

                <h2 className="dt-title2">🔶 2. Non-Primitive (Reference) Data Types</h2>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 1. Object</h4>
                    <h5 className="dt-text">Collection of key = value pairs</h5>
                    <h5 className="dt-text">Example: let person = {"{ name: 'Amy', age: 20 }"};</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 2. Array</h4>
                    <h5 className="dt-text">Stores multiple values</h5>
                    <h5 className="dt-text">let nums = [1, 2, 3];</h5>
                </div>

                <div className="dt-card">
                    <h4 className="dt-title">✔ 3. Function</h4>
                    <h5 className="dt-text">Reusable block of code</h5>
                    <h5 className="dt-text">function add(a, b) {"{ return a + b; }"}</h5>
                </div>

                <div className="dt-card">
                    <h3 className="dt-title">✨ Interview Tips and Tricks (Important) ✨</h3>

                    <h6 className="dt-tip">◈ (==) — compares only value</h6>
                    <h6 className="dt-tip">◈ (===) — compares value + type</h6>
                    <h6 className="dt-tip">◈ (2 == "2") → true</h6>
                    <h6 className="dt-tip">◈ (2 === "2") → false</h6>
                    <h6 className="dt-tip">◈ (2 + "2") → "22"</h6>
                    <h6 className="dt-tip">◈ (2 - "2") → 0</h6>
                    <h6 className="dt-tip">◈ (undefined == null) → true</h6>
                    <h6 className="dt-tip">◈ ([] === []) → false</h6>
                </div>

            </div>
        </>
    );
}
