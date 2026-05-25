import React, {useState} from 'react'

const Counter = () => {
  const [num, setNum] = useState(0)

  const IncreaseNum=()=>{
    setNum(num+1)
  }

  const decreaseNum=()=>{
    setNum(num-1)
  }

  const Increase5Num=()=>{
    setNum(num+5)
  }

  const reset0=()=>{
    setNum(0)
  }
  return (
    <div>
      <p>{num}</p>
      <button onClick={IncreaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={Increase5Num}>Increase by 5</button>
      <button onClick={reset0}>reset</button>

    </div>
  )
}

export default Counter
