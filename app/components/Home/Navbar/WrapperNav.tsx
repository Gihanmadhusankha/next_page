"use client"
import Nav from './Nav'
import MobileNav from './MobileNav'
import { useState } from 'react'

const WrapperNav = () => {

    const[showNav,setShowNav]=useState(false);
    const openNavHandler=()=>setShowNav(true);
    const closeNavHandler=()=> setShowNav(false);
  return (
    <>
    <Nav openNav={openNavHandler}/>
    <MobileNav showNav={showNav} closeNav={closeNavHandler}/>
    </>
  )
}

export default WrapperNav;