import React , {useReducer} from 'react'

const ReducerHook = () => {
    function reducer(state,action){
        switch(action.type){
            case "INC":
                return state+1
            case "DEC":
                return state-1
            case "RESET":
                return 0
            default:
                return state;
        }
    }
    const [state,dispatch] = useReducer(reducer, 0)
  return (
    <div>
      <div>
        <p>Count:{state}</p>
        <button onClick={()=>{dispatch({type:"INC"})}}>Increment</button>
        <button onClick={()=>{dispatch({type:"DEC"})}}>Decrement</button>
        <button onClick={()=>{dispatch({type:"RESET"})}}>Reset</button>
      </div>
    </div>
  )
}

export default ReducerHook
