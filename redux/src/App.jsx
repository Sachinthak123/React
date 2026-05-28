import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increament,increamentbyamount,decreament } from "./redux/features/counterSlice";

import { counterSlice } from "./redux/features/counterSlice";

const App = () => {

  const [num, setNum] = useState(0)

  const dispatch = useDispatch();

  const count = useSelector((state)=>state.counter.value)

  return (
    <div>
      <h1>{count}</h1>

      <input type="number" value={num} onChange={(e)=>{
        setNum(e.target.value)
      }}/>

      <button onClick={()=>{
dispatch(increament())
      }}>Increament
      </button>
      <button  onClick={()=>{
        dispatch(decreament())
      }}>
        Decreament
      </button>

      

      <button onClick={()=>{
        dispatch(increamentbyamount(Number(num)))
      }}>
        Increament by amount
      </button>
    </div>
  )
}

export default App
