import React, { useState } from 'react'

const CharacterCounter = () => {

  const [character, setCharacter] = useState('')


  return (
    <div>
      <h1>Character Counter</h1>
      <textarea value={character} onChange={(e)=>{
        setCharacter(e.target.value)
        
      }} className='character'>
      </textarea>


      <h2>Characters: {character.length}</h2>
      
    </div>
  )
}

export default CharacterCounter
