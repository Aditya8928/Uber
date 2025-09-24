import React, { useState } from "react";
import { IoGlobeSharp, IoCarSportOutline } from "react-icons/io5";
import { RiContactsLine } from "react-icons/ri";
import { SiModrinth, SiMerck } from "react-icons/si";
import { ImSpoonKnife } from "react-icons/im";
import { TbBikeFilled } from "react-icons/tb";
import { FaBusinessTime } from "react-icons/fa";
import { BsFillTrainFreightFrontFill } from "react-icons/bs";
import { FaBars, FaTimes } from "react-icons/fa";

function Help() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center justify-between w-full px-4 py-3 text-white bg-black">
        {/* Logo */}
        <h1 className="font-mono text-2xl cursor-pointer sm:text-3xl">Uber</h1>

        {/* Desktop Menu */}
        <ul className="hidden gap-6 font-medium md:flex">
          <li className="flex items-center gap-2 cursor-pointer">
            <IoGlobeSharp /> EN-GB
          </li>
          <li className="flex items-center gap-2 cursor-pointer">
            <RiContactsLine /> Log in
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div
          className="text-2xl cursor-pointer md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-2/3 bg-black text-white transform ${
            open ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 md:hidden`}
        >
          <ul className="flex flex-col gap-6 p-6 text-lg">
            <li className="flex items-center gap-2">
              <IoGlobeSharp /> EN-GB
            </li>
            <li className="flex items-center gap-2">
              <RiContactsLine /> Log in
            </li>
          </ul>
        </div>
      </nav>

      {/* Page Body */}
      <div className="font-sans antialiased text-gray-800 bg-white">
        <div className="container px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Header */}
          <header className="flex items-center pb-10">
            <span className="text-2xl font-medium sm:text-3xl">Help</span>
          </header>

          {/* Main Content */}
          <main className="mb-6 text-center">
            <h1 className="mb-6 text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
              Welcome to Uber Support
            </h1>
            <p className="max-w-2xl mx-auto text-sm text-gray-600 mb-14 sm:text-base lg:text-lg">
              We're here to help. Looking for customer service contact
              information? Explore support resources for the relevant products
              below to find the best way to reach out about your issue.
            </p>

            {/* Responsive Grid */}
            <div className="grid grid-cols-2 gap-4 font-bold sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <IoCarSportOutline className="w-8 h-8 mb-4" />
                Riders
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <SiModrinth className="w-8 h-8 mb-4" />
                Driving & Delivering
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <ImSpoonKnife className="w-8 h-8 mb-4" />
                Uber Eats
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <SiMerck className="w-8 h-8 mb-4" />
                Merchants & Restaurants
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <TbBikeFilled className="w-8 h-8 mb-4" />
                Bike & Scooters
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <FaBusinessTime className="w-8 h-8 mb-4" />
                Uber for Business
              </div>
              <div className="w-full aspect-square bg-[#F3F3F3] flex flex-col items-center justify-center hover:bg-gray-200 cursor-pointer">
                <BsFillTrainFreightFrontFill className="w-8 h-8 mb-4" />
                Freight
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default Help;





// import React from "react";
//  import { IoGlobeSharp } from "react-icons/io5";
//  import { RiContactsLine } from "react-icons/ri";
//  import { IoCarSportOutline } from "react-icons/io5";
//  import { SiModrinth } from "react-icons/si";
//  import { ImSpoonKnife } from "react-icons/im";
//  import { SiMerck } from "react-icons/si";
//  import { TbBikeFilled } from "react-icons/tb";
//  import { FaBusinessTime } from "react-icons/fa";
//  import { BsFillTrainFreightFrontFill } from "react-icons/bs";


// function Help() {
//   return (
//     <>
//       <div>
//         <div>
//           <div className="flex items-center justify-evenly px-2 py-3 text-white bg-black max-auto gap-[130vmin]">
//             {/*left side */}
//             <h1 className="mb-2 font-mono text-3xl cursor-pointer ">
//               Uber
//             </h1>
//             {/* right side */}

//             <ul className="flex gap-6">
               
//                     <li className="flex items-center justify-center gap-2 font-medium">
//                     <IoGlobeSharp  />
//                     EN-GB</li>
               
//                 <li className="flex items-center justify-center gap-2 font-medium">
//                     <RiContactsLine />
//                      Log in
//                      </li>
//             </ul>
//           </div>
//         </div>

//          <div className="font-sans antialiased text-gray-800 bg-white">
//       <div className="container px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
//         {/* Header */}
//         <header className="flex items-center pb-14 ">
//           <div className="flex items-center ">
//             <span className="text-3xl font-medium ">Help</span>
//           </div>
//         </header>

//         {/* Main Content */}
//         <main className="mb-6 text-center">
//           <h1 className="mb-8 text-4xl font-bold text-black sm:text-4xl lg:text-5xl">
//             Welcome to Uber Support
//           </h1>
//           <p className="max-w-2xl mx-auto mb-20 text-sm black text- sm:text-lg">
//             We're here to help. Looking for customer service contact information? Explore support 
//             resources for the relevant products below to find the best way to reach out about your issue.
//           </p>

//           {/* Grid of Services */}
//           <div className="grid items-center justify-center grid-cols-2 gap-4 font-bold sm:grid-cols-4 lg:grid-cols-7">
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
           
//            <IoCarSportOutline className="h-[4vmin] w-[4vmin] mb-10"/>
//             Riders
//            </div>
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//              <SiModrinth  className="h-[4vmin] w-[4vmin] mb-10"/>
//             Driving &<br></br> Delivering
//            </div>
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//              <ImSpoonKnife  className="h-[4vmin] w-[4vmin] mb-10"/>
//             Uber Eats
//            </div>
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//              <SiMerck className="h-[4vmin] w-[4vmin] mb-10"/>
//             Merchents & Resturents
//            </div>
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//              <TbBikeFilled className="h-[4vmin] w-[4vmin] mb-10"/>
//             Bike &<br></br> Scooters
//            </div>
//            <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//              < FaBusinessTime   className="h-[4vmin] w-[4vmin] mb-10"/>
//             Uber for<br></br> Bussiness
//            </div>
//             <div className="w-[22vmin] h-[22vmin] bg-[#F3F3F3] items-center flex flex-col justify-center">
//                  <BsFillTrainFreightFrontFill  className="h-[4vmin] w-[4vmin] mb-10"/>
//                 Freight
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>



    
//       </div>
//     </>
//   );
// }

// export default Help;
