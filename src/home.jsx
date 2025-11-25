import Img from "./assets/js.jpg";
import Imgf from "./assets/img.jpg";
import "./index.css";

export default function Home() {
  return (
    <div className="home-container">
      <img className="js2" src={Imgf} alt="loading image" />
      <h1 className="main-title">Learn JavaScript today, build the future tomorrow.</h1>
      <h1 className="quote">“I built all this… with JavaScript.”</h1>
    </div>
  );
}
