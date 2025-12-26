"use client";
import Logo from '../../Helper/Logo/Logo';
import { NAVLINKS } from '@/app/constant/constant';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HiBars3BottomRight } from 'react-icons/hi2';

type Props={
    openNav:()=>void;
}
const Nav = ({openNav}:Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      else setNavBg(false);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className={`fixed top-0 w-full z-[100] transition-all duration-200 ${navBg ? "bg-white shadow-md" : "bg-transparent"}`}>
      <div className="flex items-center h-[12vh] justify-between w-[90%] xl:w-[80%] mx-auto">
        
        <Logo />

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {NAVLINKS.map((link) => (
            <Link
              href={link.url}
              key={link.id}
              className="text-black hover:text-red-600 font-medium transition-all duration-200"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector(link.url);
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Button + Hamburger */}
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 rounded-full font-semibold text-sm cursor-pointer hover:bg-red-800 transition-all duration-200 bg-red-600 text-white">
            Get Started For Free
          </button>
          <HiBars3BottomRight  
          onClick={openNav}
          className="w-8 h-8 cursor-pointer text-black lg:hidden" />
        </div>

      </div>
    </div>
  );
};

export default Nav;
