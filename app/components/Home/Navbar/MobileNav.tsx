"use client";

import React from "react";
import { NAVLINKS } from "@/app/constant/constant";
import { CgClose } from "react-icons/cg";

type Props ={
    showNav:boolean;
    closeNav:()=>void;
}

const MobileNav = ({closeNav,showNav}:Props) => {
    const navOpenCloseStyle=showNav ?"translate-x-0" :"translate-x-[-100%]";
  return (
    <>
      {/* Overlay */}
      <div className={`fixed ${navOpenCloseStyle} inset-0 bg-black opacity-70 z-[100] transition-all duration-500`}></div>

      {/* Side Menu */}
      <div className={`fixed ${navOpenCloseStyle} top-0 left-0 h-full w-[80%] sm:w-[60%] bg-amber-300 z-[1050] flex flex-col justify-center items-center space-y-6 transition-all duration-500 delay-300`}>
        {NAVLINKS.map((link) => (
          <a
            href={link.url}
            key={link.id}
            className="text-black hover:text-red-600 font-medium transition-all duration-200 text-lg"
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector(link.url);
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
              closeNav();
            }}
          >
            {link.label}
          </a>
        ))}
        <CgClose onClick={closeNav} className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6"/>
      </div>
    </>
  );
};

export default MobileNav;
