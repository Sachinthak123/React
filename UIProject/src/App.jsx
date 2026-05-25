import React from 'react'
import Section1 from '../components/Section1/Section1';

const App = () => {

  const users =[
    {
      img:'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

      intro:'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae exercitationem, odio asperiores magni perferendis ut.',

      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1673976275849-986056b83cae?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

      intro:'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae exercitationem, odio asperiores magni perferendis ut.',

      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/flagged/photo-1575227057258-50cb9bffb1af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

      intro:'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae exercitationem, odio asperiores magni perferendis ut.',

      tag:'Underbanked'
    },

    {
      img:'https://images.unsplash.com/photo-1595074474831-c173d596b83e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

      intro:'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae exercitationem, odio asperiores magni perferendis ut.',

      tag:'underoffice'
    },


    {
      img:'https://images.unsplash.com/photo-1624718666169-674e3779c524?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

      intro:'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae exercitationem, odio asperiores magni perferendis ut.',

      tag:'undercompany'
    },
  ]

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
