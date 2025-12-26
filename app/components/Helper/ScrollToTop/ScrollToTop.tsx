"use client";
import React, { useEffect, useState } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className='fixed bottom-4 animate-pulse right-4'>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className='flex justify-center items-center cursor-pointer bg-blue-600 text-white p-3 rounded-full shadow-lg'
        >
          ↑ Top
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
