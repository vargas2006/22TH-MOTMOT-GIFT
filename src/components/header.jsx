import '../App.css'

const header = ({text}) => {

  return (
    <div className='text-center text-white font-bold text-3xl pt-2 font-playfair tracking-wide'>
        <h1>{text}</h1>
        <hr className="mx-auto my-2 w-1/3 border-t-2 border-blue-500" />
    </div>
    
  )
}

export default header