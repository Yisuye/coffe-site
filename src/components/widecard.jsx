import React from 'react'
import Espresso from '../assets/espresso.jpg'
function Widecard() {
  return (
    <div className='bg-[#562b00] grid grid-cols-4 mt-20'>
         <div className='col-span-2 flex justify-center items-center font-bold text-3xl text-white'>
            <h1>Morning Happy Hours</h1>
        </div>
        <div><img className='h-[100%]' src={Espresso} alt="placeholder" /></div>
        <div className='flex flex-col mx-auto text-2xl text-white '>
            <h1>For You</h1>
             <h1>Today</h1>
              <h1>$200</h1>
              <button>purchase</button>
        </div>
    </div>
  )
}

export default Widecard