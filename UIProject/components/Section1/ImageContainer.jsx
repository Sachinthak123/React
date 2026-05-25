import React from 'react'
import RightCard from './RightCard'

const ImageContainer = (props) => {
  return (
    <div className='w-2/3 flex gap-10 flex-nowrap overflow-x-auto py-6'>
      {props.users.map((elem ,idx)=>{
        return <RightCard img={elem.img} tag={elem.tag} intro={elem.intro} id={idx}/>
      })}
    </div>
  )
}

export default ImageContainer
