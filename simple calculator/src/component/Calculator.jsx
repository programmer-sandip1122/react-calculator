import React, { useState } from 'react'

const Calculator = () => {
  const [val, setVal] = useState()
  const handleClick=(value)=>{
setVal(val+value)
  }
  const reset=()=>{
    setVal("")
  }
  const calculate=()=>{
    try{
      setVal(eval(val));
    } catch(error){
setVal("error")
    }
  }
  return (

    
    <>
    <div className="calculator">
        <h1>Sample Calculator</h1>
     <div className="inputbar">
      <input type="text" className='result' value={val} readOnly 
       
      />
     </div>
      <div className="main">
        <div className="firstbtn">
          <button onClick={reset}>AC</button>
          <button onClick={()=>handleClick("()")}>()</button>
          <button onClick={()=>handleClick("%")}>%</button>
          <button onClick={()=>handleClick("/")}>/</button>
        </div>
        <div className="secondbtn">
         <button onClick={() => handleClick("7")}>7</button>
          <button onClick={()=>handleClick("8")}>8</button>
          <button onClick={()=>handleClick("9")}>9</button>
          <button onClick={()=>handleClick("*")}>*</button>
        </div><div className="thirdbtn">
          <button onClick={()=>handleClick("4")}>4</button>
          <button onClick={()=>handleClick("5")}>5</button>
          <button onClick={()=>handleClick("6")}>6</button>
          <button onClick={()=>handleClick("-")}>-</button>
        </div><div className="forthbtn">
          <button onClick={()=>handleClick("1")}>1</button>
          <button onClick={()=>handleClick("2")}>2</button>
          <button onClick={()=>handleClick("3")}>3</button>
          <button onClick={()=>{handleClick("+")}}>+</button>
        </div><div className="fifthbtn">
          <button onClick={()=>handleClick("0")}>0</button>
          <button onClick={()=>handleClick("00")}>00</button>
          <button onClick={()=>handleClick(".")}>.</button>
          <button onClick={calculate}>=</button>
        </div>
      </div>
      </div>
    
    </>
  )
}

export default Calculator

