import React from 'react'
// import backgroundImage from '../assets/bg1.jpg';
function Home() {
  return (
  <div className='bg-[url("/bg1.jpg")] bg-cover bg-center h-100 grid grid-cols-4'>
    <div className='col-span-2'></div>
<div className='my-auto col-span-2 md:col-span-1 '>
    <h1 className='text-6xl max-[500px]:text-4xl font-serif text-center text-[#be7f79]'>savor the perfect brew!</h1>
    <p  className='text-amber-100 ml-2 text-sm mt-2 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem illo, ipsa reprehenderit,</p>
    <button 
  className='bg-[#be7f79] text-white rounded-3xl col-span-2 px-4 w-27 py-1 my-4 hover:shadow-lg hover:scale-105 transform transition-all duration-200 ml-[39%]'>
  Order now
</button>
</div>
  </div>
  )
}

export default Home