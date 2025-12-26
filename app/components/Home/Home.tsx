import React from 'react'
import Hero from './Hero/Hero';
import About from './About/About';
import WhyChoose from './WhyChoose/WhyChoose';
import DownloadSection from './DownloadSection/DownloadSection';
import Footer from './Footer/Footer';

const Home = () => {
  return (
    <div className='overflow-hidden w-full'>
        <Hero/>
        <About/>
        <WhyChoose/>
        <DownloadSection/>
        <Footer/>
    </div>
  )
}

export default Home;