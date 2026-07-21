import React, { useRef, useState } from 'react'

const RefHook = () => {
    const[input , setInput] = useState("");
    const refElement = useRef();

    const handleClear = () => {
        setInput("");
        refElement.current.focus();
      };

    const handleColor = () => {
        refElement.current.style.color = "blue";
    }

    const handleBg = () => {
        refElement.current.style.background = "black";
    }

  return (
    <>
    <input ref={refElement} type="text" value={input} onChange={(e)=>{setInput(e.target.value)}}/>
    <button onClick={handleClear}>Clear</button>
    <button onClick={handleColor}>Change Text Color</button>
    <button onClick={handleBg}>Change Background</button>
    </>
  )
}
export default RefHook
