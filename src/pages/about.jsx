import React from 'react'
import Card from '../components/card'
function About() {
  return (
    <div className=' bg-amber-50 mt-20 mx-auto max-w-100%'>
        <h1 className='text-4xl text-center font-serif text-[#be7f79]'>why choose us?</h1>
        <div className='mx-auto grid max-[499px]:grid-cols-1 max-[730px]:grid-cols-2 max-[1000px]:grid-cols-3 max-[1270px]:grid-cols-4 max-[1540px]:grid-cols-5 max-[1810px]:grid-cols-6 max-[2080px]:grid-cols-7 '>
          <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
        </div>
        
    </div>
  )
}

export default About