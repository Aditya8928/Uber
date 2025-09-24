import React from "react";
import { FaCar } from "react-icons/fa6";
import { PiMicrophoneStageFill, PiClockFill } from "react-icons/pi";
import { SiJusteat } from "react-icons/si";
import { IoPerson } from "react-icons/io5";
import { FaAngleDown, FaDotCircle } from "react-icons/fa";
import { Bs0SquareFill } from "react-icons/bs";
import Foter from "../../components/Foter";

const Ride = () => {
  return (
    <>
      <div className="flex flex-col w-full min-h-screen">
        {/* Navbar */}
        <nav className="flex flex-wrap items-center justify-between w-full px-4 py-3 mx-auto border-b shadow-sm md:px-12 lg:px-20 max-w-screen-2xl">
          {/* Left */}
          <div className="flex items-center space-x-4 sm:space-x-8 md:space-x-16">
            <h1 className="text-xl font-semibold sm:text-2xl md:text-3xl">
              Uber
            </h1>
            <ul className="hidden space-x-4 font-medium text-black sm:flex md:space-x-8 lg:space-x-12">
              <li className="flex items-center gap-2 cursor-pointer hover:underline">
                <FaCar />
                Trip
              </li>
              <li className="flex items-center gap-2 cursor-pointer hover:underline">
                <PiMicrophoneStageFill />
                Rent
              </li>
              <li className="flex items-center gap-2 cursor-pointer hover:underline">
                <SiJusteat />
                Eat
              </li>
            </ul>
          </div>

          {/* Right */}
          <div className="flex items-center mt-2 space-x-2 sm:space-x-4 sm:mt-0">
            <button className="flex items-center gap-2 text-sm text-black sm:text-base">
              <IoPerson className="text-base sm:text-lg" />
              <span className="hidden sm:block">Log in</span>
            </button>
            <button className="px-3 py-1 text-xs text-white bg-black rounded-full sm:px-4 sm:py-2 sm:text-sm md:text-base">
              Sign up
            </button>
          </div>
        </nav>

        {/* Main Section */}
        <div className="flex flex-col flex-1 w-full gap-6 px-4 mx-auto mt-6 md:flex-row md:px-10 lg:px-16 max-w-screen-2xl">
          {/* Left Form */}
          <div className="w-full md:w-[340px] lg:w-[380px] bg-white shadow-md rounded-xl p-4 sm:p-6 space-y-3">
            <div className="relative space-y-3">
              <h2 className="text-base font-bold tracking-tight sm:text-lg md:text-xl">
                Find a trip
              </h2>

              {/* Pickup input */}
              <div className="relative">
                <FaDotCircle className="absolute text-gray-900 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Pick-up location"
                  className="w-full p-3 pl-10 pr-3 bg-[#F3F3F3] border rounded-xl text-gray-700 text-sm sm:text-base"
                />
              </div>

              {/* Drop input */}
              <div className="relative">
                <Bs0SquareFill className="absolute text-gray-900 -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Drop-off location"
                  className="w-full p-3 pl-10 pr-3 bg-[#F3F3F3] border rounded-xl text-gray-700 text-sm sm:text-base"
                />
              </div>

              {/* Time Button */}
              <button className="w-full p-3 border bg-[#F3F3F3] rounded-xl">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <PiClockFill className="text-base sm:text-lg md:text-xl" />
                    <span className="text-sm sm:text-base">Pick up now</span>
                  </div>
                  <FaAngleDown className="text-base sm:text-lg md:text-xl" />
                </div>
              </button>
            </div>

            {/* For Me Button */}
            <button className="w-[45%] sm:w-[40%] md:w-[18vmin] flex p-2 bg-[#F3F3F3] border rounded-full items-center justify-center">
              <div className="flex items-center gap-1">
                <IoPerson className="text-sm sm:text-base md:text-lg" />
                <p className="text-xs sm:text-sm">For me</p>
                <FaAngleDown className="text-xs sm:text-sm" />
              </div>
            </button>

            {/* Search Button */}
            <button className="w-full py-3 font-semibold text-[#A6A6A6] bg-[#F3F3F3] rounded-lg text-sm sm:text-base hover:bg-gray-200">
              Search
            </button>
          </div>

          {/* Right Map */}
          <div className="flex-1 h-[250px] sm:h-[300px] md:h-auto rounded-lg overflow-hidden shadow-sm">
            <iframe
              title="map"
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14673.240314074345!2d78.9629!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1639574220532!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <Foter />
    </>
  );
};

export default Ride;





// import React from "react";
// import Navbar from "../../components/Navbar";
// import { FaCar } from "react-icons/fa6";
// import { PiMicrophoneStageFill } from "react-icons/pi";
// import { SiJusteat } from "react-icons/si";
// import { IoPerson } from "react-icons/io5";
// import { FaAngleDown } from "react-icons/fa6";
// import { FaDotCircle } from "react-icons/fa";
// import { Bs0SquareFill } from "react-icons/bs";
// import { PiClockFill } from "react-icons/pi";
// import Foter from "../../components/Foter";

// const Ride = () => {
//   return (
//     <>
//       <div className="flex flex-col w-full min-h-screen">
//         {/* Navbar */}
//         <nav className="flex flex-wrap items-center justify-between w-full px-6 py-3 mx-auto border-b shadow-sm md:px-16 max-w-screen-2xl">
//           {/* Left */}
//           <div className="flex items-center space-x-6 md:space-x-20">
//             <h1 className="text-2xl font-semibold md:text-3xl">Uber</h1>
//             <ul className="hidden space-x-6 font-medium text-black md:flex md:space-x-10">
//               <li className="flex items-center gap-2 cursor-pointer hover:underline">
//                 <FaCar />
//                 Trip
//               </li>
//               <li className="flex items-center gap-2 cursor-pointer hover:underline">
//                 <PiMicrophoneStageFill />
//                 Rent
//               </li>
//               <li className="flex items-center gap-2 cursor-pointer hover:underline">
//                 <SiJusteat />
//                 Eat
//               </li>
//             </ul>
//           </div>

//           {/* Right */}
//           <div className="flex items-center mt-3 space-x-3 md:space-x-4 md:mt-0">
//             <button className="flex items-center gap-2 text-black">
//               <IoPerson className="text-lg" />
//               <span className="hidden sm:block">Log in</span>
//             </button>
//             <button className="px-4 py-2 text-sm text-white bg-black rounded-full md:text-base">
//               Sign up
//             </button>
//           </div>
//         </nav>

//         {/* Main Section */}
//         <div className="flex flex-col flex-1 w-full gap-6 px-4 mx-auto mt-6 md:flex-row md:px-14 max-w-screen-2xl">
//           {/* Left Form */}
//           <div className="w-full md:w-[350px] bg-white shadow-md rounded-xl p-4 space-y-3">
//             <div className="relative space-y-3">
//               <h2 className="text-lg font-bold tracking-tight md:text-xl">Find a trip</h2>

//               {/* Pickup input */}
//               <div className="relative">
//                 <FaDotCircle className="absolute text-gray-900 -translate-y-1/2 left-3 top-1/2" />
//                 <input
//                   type="text"
//                   placeholder="Pick-up location"
//                   className="w-full p-3 pl-12 pr-3 bg-[#F3F3F3] border rounded-xl text-gray-700 text-sm md:text-base"
//                 />
//               </div>

//               {/* Drop input */}
//               <div className="relative">
//                 <Bs0SquareFill className="absolute text-gray-900 -translate-y-1/2 left-3 top-1/2" />
//                 <input
//                   type="text"
//                   placeholder="Drop-off location"
//                   className="w-full p-3 pl-12 pr-3 bg-[#F3F3F3] border rounded-xl text-gray-700 text-sm md:text-base"
//                 />
//               </div>

//               {/* Time Button */}
//               <button className="w-full p-3 border bg-[#F3F3F3] rounded-xl">
//                 <div className="flex items-center justify-between w-full">
//                   <div className="flex items-center gap-3">
//                     <PiClockFill className="text-lg md:text-xl" />
//                     <span className="text-sm md:text-base">Pick up now</span>
//                   </div>
//                   <FaAngleDown className="text-lg md:text-xl" />
//                 </div>
//               </button>
//             </div>

//             {/* For Me Button */}
//             <button className="w-[40%] md:w-[16vmin] flex p-2 bg-[#F3F3F3] border rounded-full items-center justify-center">
//               <div className="flex items-center gap-1">
//                 <IoPerson className="text-base md:text-lg" />
//                 <p className="text-xs md:text-sm">For me</p>
//                 <FaAngleDown className="text-xs md:text-sm" />
//               </div>
//             </button>

//             {/* Search Button */}
//             <button className="w-full py-3 font-semibold text-[#A6A6A6] bg-[#F3F3F3] rounded-lg text-sm md:text-base">
//               Search
//             </button>
//           </div>

//           {/* Right Map */}
//           <div className="flex-1 h-[300px] md:h-auto rounded-lg overflow-hidden shadow-sm">
//             <iframe
//               title="map"
//               className="w-full h-full"
//               src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14673.240314074345!2d78.9629!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1639574220532!5m2!1sen!2sin"
//               allowFullScreen=""
//               loading="lazy"
//             ></iframe>
//           </div>
//         </div>
//       </div>
//       <Foter />
//     </>
//   );
// };

// export default Ride;




