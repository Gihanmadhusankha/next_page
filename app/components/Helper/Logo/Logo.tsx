import React from "react";
import { FaTasks } from "react-icons/fa";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shrink-0">
        <FaTasks className="w-5 h-5 text-white" />
      </div>

      {/* Prevents layout shifting & works in mobile */}
      <h1 className="text-xl md:text-2xl text-gray-800 font-bold hidden sm:block whitespace-nowrap">
        Tasks
      </h1>
    </div>
  );
};

export default Logo;
