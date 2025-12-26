import Image from 'next/image'
import React from 'react'

const WhyChoose = () => {
  return (
    <div id="services" className="py-24 bg-white">
      <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8'>
        <div>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800'>
            The Intelligent way to manage any project
          </h2>
          <p className='text-gray-600 text-lg mt-6'>
            Create Custom landing Page with Fastland that convert more visitors then any website
          </p>
          <div>
            <button className='mt-8 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-all duration-500'>
              Get started Now
            </button>
          </div>
        </div>
        <div>
          <Image src={"/images/hero2.jpg"} alt="whychoose" width={600} height={600}/>
        </div>
      </div>
    </div>
  )
}

export default WhyChoose