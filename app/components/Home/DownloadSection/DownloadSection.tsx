import React from "react";

const DownloadSection = () => {
  return (
    <div id="download" className="w-full flex justify-center min-h-screen items-center px-4 py-10">
      <div className="relative w-full max-w-6xl h-[200px] md:h-[250px] rounded-2xl overflow-hidden shadow-lg flex items-center">

        {/* Background layers */}
        <div className="absolute inset-0 bg-indigo-800"></div>
        <div className="absolute right-0 top-0 h-full w-[45%] md:w-[50%] bg-teal-400"></div>

        {/* Content layer */}
        <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 gap-4">

          {/* Heading */}
          <h1 className="text-white text-2xl md:text-4xl font-bold text-center md:text-left">
            Download Our App Now 🚀
          </h1>

          {/* Button */}
          <button className="bg-yellow-400 text-gray-900 font-semibold px-5 py-2 md:px-6 md:py-3 rounded-lg hover:opacity-90 transition">
            Download
          </button>

        </div>

      </div>
    </div>
  );
};

export default DownloadSection;
