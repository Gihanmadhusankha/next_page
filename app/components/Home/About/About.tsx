import Image from 'next/image'
import React from 'react'

const About = () => {
  return (
    <div id="about" className="py-24 bg-indigo-400 mt-16 lg:mt-24">
    <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8'>
        <div>
            <Image src={"/images/about.jpg"}
            alt="about"
            width={800}
            height={800}/>
        
    

        </div>
        <div>
            <h2 className='text-3xl sm:text-4xl text-white md:text-5xl lg:text-6xl font-bold'>
                Best features for your project management
            </h2>
            
        </div>
    </div>
    </div>
  )
}

export default About