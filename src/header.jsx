import "./header.css"
import Im from "./assets/jsf.webp";
export default function Head(){
    return (<><div className="head">
        <div className="circle">
        <div className="side">✦✦✦ ═══════</div>
        <div>
        <img  className="header" src={Im} alt="loading"/>
        </div>
        <div className="side">═══════ ✦✦✦</div>

        </div>
        </div>
        </>)
}