import React, { useState , useEffect } from 'react'

const EffectHook = () => {
    const [seconds , setSeconds] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => prev+1)
        },1000)
        return() => {
            clearInterval(interval);
            console.log("Interval Cleared");
        }
    },[])
  return (
    <>
    <div>
        <p>Seconds:{seconds}</p>
    </div>
    </>
  )
}

export default EffectHook
