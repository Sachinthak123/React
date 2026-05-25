import React from 'react'
import Left from './Left'
import ImageContainer from './ImageContainer'

const Page1Content = (props) => {
  return (
    <div className='flex gap-8 px-10 h-4/5 w-4/5 mx-40'>
      <Left/>
      <ImageContainer users={props.users}/>
    </div>
  )
}

export default Page1Content

