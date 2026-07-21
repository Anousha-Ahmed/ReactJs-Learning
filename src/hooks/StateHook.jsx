import React, { useState } from 'react'

const StateHook = () => {
    const [count , setCount] = useState(0);
    const [text , setText] = useState(true);
    const [textCount , setTextCount] = useState("");

    const handleInc = () => {
        setCount(count+1);
    }
    const handleDec = () => {
        setCount(count-1);
    }
    const handleReset = () => {
        setCount(0);
    }

    const toggleText = () => {
        setText(!text);
    } 
  return (
    <>
    <div>
        <p>Count:{count}</p>
        <button onClick={handleInc}>Increment</button>
        <button onClick={handleDec}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
    </div>
    <div>
        {text && <p>Hello React</p>}
        <button onClick={toggleText}>{text ? "Hide" : "Show"}</button>
    </div>
    <div>
        <input type="text" value={textCount} onChange={(e)=>{setTextCount(e.target.value)}} />
        <p>Character:{textCount.length}</p>
    </div>
    </>
  )
}

export default StateHook
