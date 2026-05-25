import React, { useState } from 'react'

const ToggleMode = () => {
  const [active, setActive] = useState(false)

  const toggle = () =>{
    setActive(!active)
  }

  return (
    <div className={active?"inactive":"active"}>
      <div className="card">
        <h1>Hello world</h1>
        <button onClick={toggle}>Toggle Mode</button>
      </div>
    </div>
  )
}

export default ToggleMode
