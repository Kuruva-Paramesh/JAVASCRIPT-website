import  "./basic.css"
import {useState} from "react";
import In from "./components/introduction/introduction.jsx";
import Var from "./variable/variable.jsx";
import Data from "./components/datatype.jsx";
import Op from "./components/operator/operator.jsx";
import Cond from "./components/condition/condition.jsx";
import Loop from "./components/loops/loops.jsx";
import Fun from "./components/functions/function.jsx";
import Array from "./components/array/array.jsx";
import Object from "./components/objects/objects.jsx";
import Dom from "./components/dom/dom.jsx";
import Events from "./components/event/event.jsx";
import Es6 from "./components/es6/es6.jsx";
import Classobj from "./components/class/class.jsx";
import Prom from "./components/promises/promises.jsx";
import String from "./components/string/string.jsx";
import Error from "./components/errorhanding/errorhandling.jsx";
import Curry from "./components/curryandclouser/curry.jsx";
import Async from "./components/aynsc/async.jsx";
import Call from "./components/apply&call&bind/call.jsx";
import Module from "./components/module/module.jsx";
import Eventloop from "./components/eventloop/eventloop.jsx";
import Jsonn from "./components/json/json.jsx";
import Local from "./components/local/local.jsx";
import Home from "./home.jsx";
export default function Basic(){
    
    const [page,setpage]=useState("ho");

    function jsbasic(val){
        switch(val)
        {
        case "in":
         return <In/>
        case "ho":
            return <Home/> 
        
        case "var":
            return <Var/> 
        
         case "data":
            return <Data/> 
         case "op":
            return <Op/> 
         case "cond":
            return <Cond/> 
         case "loop":
            return <Loop/>   
         case "fun":
            return <Fun/>
          case "array":
            return <Array/>  
          case "obj":
            return <Object/>
          case "dom":
            return <Dom/>  
          case "event":
            return <Events/>
          case "es6":
            return <Es6/>    
         case "class":
            return <Classobj/>  
         case "prom":
            return <Prom/> 
         case "string":
            return <String/>  
         case "error":
            return <Error/> 
         case "curry":
            return <Curry/>   
         case "async":
            return <Async/> 
         case "call":
            return <Call/> 
         case "module":
            return <Module/>
         case "local":
            return <Local/>
         case "json":
            return <Jsonn/>   
         case "event1":
            return <Eventloop/>  
                        

         
    }
   }

    return (
    <>
    <div className="basic">
        <div className="left">
            <h2 onClick={()=>setpage("ho")}>Home</h2>
            <h3><u>JavaScript Basic</u></h3>
             <h5 onClick={()=>setpage("in")}>What Is JavaScript</h5>
             <h5 onClick={()=>setpage("var")}>Variables</h5>
             <h5 onClick={()=>setpage("data")}>Data Types</h5>
             <h5 onClick={()=>setpage("op")}> Operators</h5>
             <h5 onClick={()=>setpage("cond")}>Conditional Statements</h5>
             <h5 onClick={()=>setpage("loop")}>Loops</h5>
             <h5 onClick={()=>setpage("fun")}>Functions</h5>
             <h5 onClick={()=>setpage("array")}> Arrays</h5>
             <h5 onClick={()=>setpage("obj")}> Objects</h5>
             <h5 onClick={()=>setpage("dom")}> DOM Manipulation</h5>
             <h5 onClick={()=>setpage("event")}> Events</h5>
             <h5 onClick={()=>setpage("es6")}> ES6 Features</h5>
             <h5 onClick={()=>setpage("class")}>Classes & Objects</h5>
             <h5 onClick={()=>setpage("prom")}>Promises & Async/Await</h5>
             <h3><u>Advance JavaScript</u></h3>
             <h5 onClick={()=>setpage("string")}>String</h5>
             <h5 onClick={()=>setpage("error")}>Error Handling</h5>
             <h5 onClick={()=>setpage("module")}>Modules</h5>
             <h5 onClick={()=>setpage("curry")} >Currying & Closuer</h5>
             <h5 onClick={()=>setpage("async")}>Asynchronous</h5>
             <h5 onClick={()=>setpage("call")}>Call, Apply, Bind</h5>
             <h5 onClick={()=>setpage("event1")}>Event Loop & Call Stack</h5>
             <h5 onClick={()=>setpage("local")}>Local Storage & Session Storage</h5>
             <h5 onClick={()=>setpage("json")}>JSON (JavaScript Object Notation)</h5>
          </div>

        <div className="right">
             {jsbasic(page) }
          </div>

    </div>
    
    
    </>);
}