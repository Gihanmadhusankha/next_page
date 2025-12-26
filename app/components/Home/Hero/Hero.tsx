import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
   <div id="home" className='relative w-full h-[145vh] lg:min-h-screen items-center flex justify-center flex-col pt-24 pb-16'>
  <div className="relative">
    
    {/* Yellow circle (now behind text) */}
    <div className="w-36 h-36 rounded-full bg-yellow-400 absolute 
      top-[50px] left-1 z-0"></div>

    {/* Text (now above circle) */}
    <h1 className="relative z-10 text-3xl sm:text-4xl md:text-5xl 
      lg:text-6xl font-bold text-center text-gray-600 mt-16 ml-[15px]">
      The intelligent way to <br/> manage projects.
    </h1>
   

  </div>
   <p className='mt-10 text-base sm:text-lg  lg:text-xl  leading-8 text-center text-gray-400'>
      Create Custom landing Page with Fastland that<br/>convert more visitors then any website
    </p>
    <div className='h-20 rounded-full mt-8 md:px-4 w-[95%] md:w-1/2 lg:w-1/3 border-2 border-gray-300 flex items-center justify-between'>
    <input 
    type="text"
    className='h-[90%] outline-none ml-4 placeholder:text-gray-600 text-gray-600 rounded-full'
    placeholder='@ Enter your Email'/>
    <button className='h-[80%] mr-4 px-6 rounded-full font-semibold text-sm cursor-pointer bg-orange-600 hover:bg-orange-600 transition-all duration-500 text-white'>
      Start Now</button></div>

  <div className='mt-8'>
    <Image src={'/images/hero2.jpg'} alt="img" width={500} height={500}/>
  </div>
</div>

  )
}

export default Hero