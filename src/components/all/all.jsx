import "./all.css";
import Img from "../../assets/img.jpg"
export default function Playground() {

  return (
    <>
    <div className="foot">
     <div className="total">
       <div className="create">
        Created by
       </div>
        <div>
        <h6>Name :Kuruva Paramesh,</h6> 
        <h6>Mobile no: 8688936412,</h6>
        <h6>E-mail:kuruvaparamesh26@gmail.com.</h6>
        </div>
        <div>
           <a href="https://www.programiz.com/javascript/online-compiler/" target=" blank">
        PlayGround
      </a>
        </div>
        <div>
          <img  className="foo"
          src={Img} alt="loading"/>

        </div>
      </div>
      
      </div>
    </>
  );
}
