import React, { useState } from 'react'

const Destructuring = () => {
  const [num, setNum] = useState({user:'sachin', age:28});

  const btnClicked = () =>{
    setNum(prev=>({...prev,age:50, user:'nikhil'}))
  }

  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default Destructuring
