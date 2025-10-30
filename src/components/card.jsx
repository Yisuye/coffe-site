import React from 'react'
import coffe from '../assets/coffe.jpg'
function Card() {
  return (
    <div className=' border max-[499px]:w-80 m-4 min[500px]:w-60 min[730px]:w-60 rounded max-w-80'>
        <img src={coffe} alt="coffe" className='w-100% rounded' />
        <h1 className='font-bold underline text-center'>Espresso</h1>
        <p className='text-sm m-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem illo, ipsa reprehenderit</p>
        <button 
  className='bg-[#be7f79] text-white rounded-3xl col-span-2 px-4 w-27 py-1 m-auto hover:shadow-lg hover:scale-105 transform transition-all duration-200 m-auto md:ml-[20%]'>
  Order now
</button>
    </div>
  )
}

export default Card