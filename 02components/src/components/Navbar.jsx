const Navbar = () => {

const navlink = ["Home","About","Contact","resume"];
  return (
    <div className="flex justify-between bg-gray-900">
      <div className="left w-1/4 m-2">
        <h2 className='text-xl font-bold uppercase'>Portfolio</h2>
      </div>
      <div className="right flex gap-2 ">
        {
          navlink.map((elem,idx)=>{
           return <a id={idx}>{elem}</a>
          })
        }
      </div>
    </div>
  )
}

export default Navbar
