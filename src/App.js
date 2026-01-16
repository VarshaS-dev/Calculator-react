import { useState, useEffect } from "react";
import "./App.css";

function App(){
  const [display, setDisplay] = useState("0");
  const [res, setRes] = useState("");
  const [isError, setIsError] = useState(false);

  const handleClick = (value) => {
    
    if(isError){
      setDisplay(value);
      setRes("");
      setIsError(false);
      return;
    }

    setDisplay(prev=> prev==="0"? value: prev + value);
  };

  const clearDisplay = () => {
    setDisplay("0");
    setRes("");
  };

  const backSpace = () => {
    if (isError) {
    setDisplay("0");
    setRes("");
    setIsError(false);
    return;
  }

  setDisplay(prev =>
    prev.length > 1 ? prev.slice(0, -1) : "0"
  );
  };

  const calculate = () => {
    try{
      const evaluated= eval(display);
      setRes(evaluated.toString());
      setIsError(false);
    }
    catch{
      setDisplay("Error");
      setIsError(true);
    }
  };

  useEffect(() => {
    if(isError){
      const timer = setTimeout(() => {
        setDisplay("0");
        setRes("");
        setIsError(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isError]);
  
  return(
    <div className="calculator">
      <h1 className="titan-one-regular"> Calculator</h1>

      <div className="display">
        <div className="input">{display}</div>
        <div className="result">{res}</div>
      </div>

      <div className="buttons">
        <button onClick={()=> handleClick("7")}>7</button>
        <button onClick={()=> handleClick("8")}>8</button>
        <button onClick={()=> handleClick("9")}>9</button>
        <button onClick={()=> handleClick("+")}>+</button>

        <button onClick={()=> handleClick("4")}>4</button>
        <button onClick={()=> handleClick("5")}>5</button>
        <button onClick={()=> handleClick("6")}>6</button>
        <button onClick={()=> handleClick("-")}>-</button>

        <button onClick={()=> handleClick("1")}>1</button>
        <button onClick={()=> handleClick("2")}>2</button>
        <button onClick={()=> handleClick("3")}>3</button>
        <button onClick={()=> handleClick("*")}>*</button>

        <button onClick={()=> handleClick("0")}>0</button>
        <button onClick={calculate}>=</button>
        <button onClick={clearDisplay}>C</button>
        <button onClick={()=> handleClick("/")}>/</button>

        <button onClick={backSpace}>back space</button>
      </div>
    </div>
  );

}



export default App;