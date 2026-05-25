import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <>
      <div className="parent">
        <Card name="Sachin Thak" age={27} img="https://images.unsplash.com/photo-1778994549970-d9a5470cf5d1?q=80&w=1446&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
        <Card name="Nikhil Thak" age={25} img="https://images.unsplash.com/photo-1779044991881-b1d0763fefe4?q=80&w=1229&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      </div>
    </>
  )
}

export default App
