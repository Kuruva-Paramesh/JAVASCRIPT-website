import "./App.css";
import Basic from "./basic.jsx";
import Head from "./header.jsx";
import Play from "./components/all/all.jsx"

export default function App(){
  return (
  <>
  <div className="full">
  <Head/>
  <Basic/>
  <Play/>
  </div>
  </>
  )
}