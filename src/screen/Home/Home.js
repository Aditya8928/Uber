// import React from "react";

// import {
//   car_image,
//   box1_image,
//   box2_image,
//   box3_image,
//   box4_image,
//   box5_image,
//   box6_image,
//   box7_image,
//   box8_image,
//   box9_image,
//   box10_image,
// } from "../../assets/media/MediaCall";

// import Navbar from "../../components/Navbar";
// import { FaLocationDot } from "react-icons/fa6";
// import { FaLocationArrow } from "react-icons/fa";
// import { BsCalendarEventFill } from "react-icons/bs";
// import { FaClock } from "react-icons/fa6";
// import { FaChevronDown } from "react-icons/fa";
// import { BsListStars } from "react-icons/bs";

// const Home = () => {
//   return (
//     <>
//       <Navbar />

//       <div className="px-4 lg:px-16">
//         {/* Hero Section */}
//         <div className="flex flex-col items-center gap-8 py-12 lg:flex-row">
//           {/* Left Column */}
//           <div className="flex flex-col w-full gap-4 lg:w-1/2">
//             <div className="flex items-center gap-2 text-gray-700">
//               <FaLocationDot className="mt-1" />
//               <p className="font-semibold">Lucknow, IN</p>
//               <span className="underline cursor-pointer">Change City.</span>
//             </div>

//             <h1 className="mt-4 text-4xl font-bold md:text-5xl lg:text-6xl">
//               Go anywhere with <br />Uber
//             </h1>

//             <div className="relative flex flex-col gap-4 mt-6">
//               {/* Pickup */}
//               <div className="flex items-center w-full gap-2 p-3 bg-gray-100 rounded-lg">
//                 <div className="w-2 h-2 bg-black rounded-full"></div>
//                 <span className="flex justify-between w-full text-gray-500">
//                   Pickup location
//                   <FaLocationArrow className="text-2xl text-black" />
//                 </span>
//               </div>

//               {/* Dropoff */}
//               <div className="flex items-center w-full gap-2 p-3 bg-gray-100 rounded-lg">
//                 <div className="w-2 h-2 bg-black"></div>
//                 <span className="text-gray-500">Dropoff location</span>
//               </div>

//               <div className="absolute h-12 border-l-2 border-gray-600 left-3.5 top-16 font-thin"></div>
//             </div>

//             {/* Date & Time */}
//             <div className="flex flex-col gap-4 mt-6 sm:flex-row">
//               <div className="flex flex-col flex-1">
//                 <h1 className="text-gray-500">Date</h1>
//                 <div className="flex items-center gap-6 p-3 text-gray-500 bg-gray-100 rounded-lg">
//                   <BsCalendarEventFill className="text-black" /> Today
//                 </div>
//               </div>
//               <div className="flex flex-col flex-1">
//                 <h1 className="text-gray-500">Time</h1>
//                 <div className="flex items-center justify-between gap-6 p-3 text-gray-500 bg-gray-100 rounded-lg">
//                   <div className="flex items-center gap-6">
//                     <FaClock className="text-black" /> Now
//                   </div>
//                   <FaChevronDown className="ml-auto font-extrabold text-black" />
//                 </div>
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex flex-col items-center gap-4 mt-6 sm:flex-row">
//               <div className="flex items-center justify-center w-full h-12 text-lg font-semibold text-gray-100 bg-black sm:w-36 rounded-xl">
//                 See prices
//               </div>
//               <h1 className="text-lg tracking-wide text-center text-gray-800 border-b-2 border-gray-300 sm:text-left hover:border-gray-900">
//                 Log in to see your recent activity
//               </h1>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="flex justify-center w-full lg:w-1/2">
//             <img
//               src={car_image.image}
//               alt="car"
//               className="object-cover w-full max-w-md rounded-xl lg:max-w-lg"
//             />
//           </div>
//         </div>

//         {/* Suggestions Section */}
//         <div className="mt-12">
//           <h1 className="ml-0 text-3xl font-bold md:text-4xl lg:ml-20">
//             Suggestions
//           </h1>
//           <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
//             {[box1_image, box2_image, box3_image, box4_image, box5_image, box6_image].map((box, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center gap-4 p-6 bg-gray-100 shadow-md rounded-xl md:flex-row"
//               >
//                 <div className="flex-1">
//                   <h2 className="text-lg font-semibold">{box.title || `Title ${i + 1}`}</h2>
//                   <p className="mt-2 text-xs">{box.description || "Description goes here."}</p>
//                   <button className="px-4 py-2 mt-4 font-semibold text-gray-900 bg-white rounded-full shadow">
//                     Details
//                   </button>
//                 </div>
//                 <div className="flex-1">
//                   <img
//                     src={box.image}
//                     alt={`box-${i}`}
//                     className="object-cover w-full rounded-xl"
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Login Section */}
//         <div className="flex flex-col items-center gap-8 py-12 lg:flex-row justify-evenly">
//           <div className="flex flex-col w-full gap-4 lg:w-1/2">
//             <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
//               Log in to see your account <br /> details
//             </h1>
//             <p className="mt-4 text-lg text-gray-700">
//               View past trips, tailored suggestions, support resources, <br /> and more.
//             </p>
//             <div className="flex flex-col gap-6 mt-6 sm:flex-row">
//               <button className="w-full px-6 py-3 font-semibold text-white bg-black rounded-xl sm:w-auto">
//                 Log in to your account
//               </button>
//               <h1 className="text-lg tracking-wide text-center text-gray-800 border-b-2 border-gray-300 hover:border-gray-900 sm:text-left">
//                 Create an account
//               </h1>
//             </div>
//           </div>
//           <div className="flex justify-center w-full lg:w-1/2">
//             <img
//               src={box7_image.image}
//               alt=""
//               className="object-cover w-full max-w-md rounded-xl lg:max-w-lg"
//             />
//           </div>
//         </div>

//         {/* Plan for later Section */}
//         <div>
//           <h1 className="ml-0 text-3xl font-bold md:text-4xl lg:ml-20">Plan for later</h1>
//         </div>

//         {/* Uber Reserve Section */}
//         <div className="flex flex-col items-center justify-center gap-6 py-12 lg:flex-row">
//           <div className="w-full lg:w-[65%] bg-[#9DCDD6] rounded-xl p-8">
//             <h1 className="text-3xl font-bold md:text-4xl">
//               Get your ride right<br />with Uber Reserve
//             </h1>
//             <p className="mt-4 text-xl font-semibold">Choose date and time</p>
//             <div className="flex flex-col gap-4 mt-4 sm:flex-row">
//               <div className="flex-1">
//                 <h1 className="text-gray-500">Date</h1>
//                 <div className="flex items-center gap-2 p-3 text-gray-500 bg-gray-100 rounded-lg">
//                   <BsCalendarEventFill className="text-black" /> Today
//                 </div>
//               </div>
//               <div className="flex-1">
//                 <h1 className="text-gray-500">Time</h1>
//                 <div className="flex items-center gap-2 p-3 text-gray-500 bg-gray-100 rounded-lg">
//                   <FaClock className="text-black" /> Now
//                   <FaChevronDown className="ml-auto font-extrabold text-black" />
//                 </div>
//               </div>
//             </div>
//             <div className="flex items-center justify-center h-12 w-full sm:w-[52vmin] mt-4 text-lg font-semibold text-gray-100 bg-black rounded-xl">
//               See prices
//             </div>
//           </div>
//           <div className="w-full lg:w-[35%] bg-white rounded-lg shadow-md p-4">
//             <h2 className="mb-4 text-xl font-semibold">Benefits</h2>
//             <div className="space-y-4">
//               <div className="flex items-start gap-4">
//                 <BsCalendarEventFill size={24} className="mt-1 text-gray-600" />
//                 <p className="text-gray-800">Choose your exact pickup time up to 90 days in advance.</p>
//               </div>
//               <div className="flex items-start gap-4">
//                 <FaClock size={24} className="mt-1 text-gray-600" />
//                 <p className="text-gray-800">Extra wait time included to meet your ride.</p>
//               </div>
//               <div className="flex items-start gap-4">
//                 <BsListStars size={24} className="mt-1 text-gray-600" />
//                 <p className="text-gray-800">Cancel at no charge up to 60 minutes in advance.</p>
//               </div>
//             </div>
//             <div className="mt-6 text-sm text-gray-500">
//               <a href="#" className="p-4 underline hover:text-gray-700">
//                 See terms
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Drive Section */}
//         <div className="flex flex-col items-center gap-8 py-12 lg:flex-row justify-evenly">
//           <div className="w-full lg:w-[50%]">
//             <img src={box8_image.image} alt=" " className="object-cover w-full h-auto rounded-xl" />
//           </div>
//           <div className="w-full lg:w-[50%] flex flex-col gap-4">
//             <h1 className="text-3xl md:text-4xl lg:text-[5vmin] font-bold">
//               Drive when you want, make<br /> what you need
//             </h1>
//             <p className="mt-4 text-gray-700">
//               Make money on your schedule with deliveries or rides—or both. You can use your own car or choose a rental through Uber.
//             </p>
//             <div className="flex flex-col items-center gap-4 mt-4 sm:flex-row">
//               <button className="px-6 py-3 font-medium text-white bg-black rounded-lg hover:bg-gray-800">
//                 Get started
//               </button>
//               <p className="text-gray-800">
//                 Already have an account?{" "}
//                 <a href="#" className="font-medium underline hover:text-black">
//                   Sign in
//                 </a>
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Business Section */}
//         <div className="flex flex-col items-center gap-8 py-12 lg:flex-row justify-evenly">
//           <div className="w-full lg:w-[50%] flex flex-col gap-4">
//             <h1 className="text-[5vmin] font-bold">The Uber you know,<br /> reimagined for business</h1>
//             <p className="mt-4 text-gray-700">
//               Uber for Business is a platform for managing global rides and meals, <br /> and local deliveries, for companies of any size.
//             </p>
//             <div className="flex items-center gap-4 mt-4">
//               <button className="px-6 py-3 font-medium text-white bg-black rounded-lg hover:bg-gray-800">
//                 Get started
//               </button>
//               <p className="p-1 text-gray-700 underline hover:text-gray-400">
//                 Check out our solutions
//               </p>
//             </div>
//           </div>
//           <div className="w-full lg:w-[50%]">
//             <img src={box9_image.image} alt="Uber business" className="object-cover w-full h-auto rounded-xl" />
//           </div>
//         </div>

//         {/* Rent Section */}
//         <div className="flex flex-col items-center gap-8 py-12 lg:flex-row justify-evenly">
//           <div className="w-full lg:w-[50%]">
//             <img src={box10_image.image} alt=" " className="object-cover w-full h-auto rounded-xl" />
//           </div>
//           <div className="w-full lg:w-[50%] flex flex-col gap-4">
//             <h1 className="text-[5vmin] font-bold">Make money by renting out<br /> your car</h1>
//             <p className="mt-4 text-gray-700">
//               Connect with thousands of drivers and earn more per week with Uber’s free fleet management tools.
//             </p>
//             <button className="px-6 py-3 mt-4 font-medium text-white bg-black rounded-lg hover:bg-gray-800">
//               Get started
//             </button>
//           </div>
//         </div>

//         {/* Apps Section */}
//         <div className="w-full h-auto py-12 bg-gray-100">
//           <div className="px-4 lg:px-44">
//             <h1 className="p-6 font-serif text-3xl font-bold md:text-4xl">It’s easier in the apps</h1>
//           </div>
//         </div>
//       </div>
//     </>
//   );

// };

// export default Home;

import React from "react";

import {
  car_image,
  box1_image,
  box2_image,
  box3_image,
  box4_image,
  box5_image,
  box6_image,
  box7_image,
  box8_image,
  box9_image,
  box10_image,
} from "../../assets/media/MediaCall";

import Navbar from "../../components/Navbar";
import { FaLocationDot } from "react-icons/fa6";
import { FaLocationArrow } from "react-icons/fa";
import { BsCalendarEventFill } from "react-icons/bs";
import { FaClock } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa";
import { BsListStars } from "react-icons/bs";

const Home = () => {
  return (
    <>
      <Navbar />
      <div>
        <div className="flex items-center p-4 mx-auto gap-14 sm:p-8 md:p-12 lg:p-16 max-w-7xl">
          <div className="w-[70vmin]">
            <div className="hidden gap-2 xl:flex">
              <FaLocationDot className="mt-1" />
              <p className="font-semibold">Lucknow,IN</p>{" "}
              <span className="underline">Change City.</span>
            </div>

            {/* Heading */}
            <h1 className="mt-4 text-xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
              Go anywhere with <br /> Uber
            </h1>

            {/* Pickup / Dropoff Section */}
            <div className="relative flex flex-col gap-4 mt-8">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-100 w-full md:w-[500px]">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="flex items-center justify-between w-full text-gray-500">
                  Pickup location
                  <FaLocationArrow className="text-xl text-black md:text-2xl" />
                </span>
              </div>

              <div className="absolute h-12 border-l-2 border-gray-600 left-3 top-7 md:top-8"></div>

              <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-100 w-full md:w-[500px]">
                <div className="w-2 h-2 bg-black"></div>
                <span className="text-gray-500">Dropoff location</span>
              </div>
            </div>

            {/* Date & Time Section */}
            <div className="hidden gap-4 mt-6 xl:flex lg:gap-6 lg:block">
              {/* Date */}
              <div className="flex flex-col w-full lg:w-[250px]">
                <h1 className="mb-1 text-gray-500">Date</h1>
                <div className="flex items-center gap-3 p-3 text-gray-500 bg-gray-100 rounded-lg">
                  <BsCalendarEventFill className="text-black" />
                  Today
                </div>
              </div>

              {/* Time */}
              <div className="flex flex-col w-full lg:w-[250px]">
                <h1 className="mb-1 text-gray-500">Time</h1>
                <div className="flex items-center justify-between gap-3 p-3 text-gray-500 bg-gray-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FaClock className="text-black" />
                    Now
                  </div>
                  <FaChevronDown className="text-black" />
                </div>
              </div>
            </div>

            {/* Buttons Section */}
            <div className="flex flex-col items-center gap-4 mt-6 sm:flex-row sm:gap-10 sm:items-start sm:justify-start">
              <button className="flex items-center justify-center h-12 text-lg font-semibold text-gray-100 bg-black w-36 rounded-xl">
                See prices
              </button>
              <h1 className="text-lg">
                Log in to see your recent activity
              </h1>
            </div>
          </div>

          <div>
            <img
              src={car_image.image}
              alt="car"
              className="rounded-xl w-[80vmin] hidden xl:block"
            />
          </div>
        </div>

        <div className="ml-[22vmin] text-4xl font-bold font-sans">
          Suggestions
        </div>

        <div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6 justify-evenly items-center mt-6 max-w-6xl mx-auto">
            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg text-gray-900">Ride</h2>
                <p class="text-xs mt-2">
                  Go anywhere with Uber. Request a ride, hop in, and go.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold  text-gray-900 ">
                  Details
                </button>
              </div>
              <div className="h-[]">
                <img src={box1_image.image} alt="" />
              </div>
            </div>

            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex  max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg">Reserve</h2>
                <p class="text-xs mt-2">
                  Reserve your ride in advance so you can relax on the day of
                  your trip.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold">
                  Details
                </button>
              </div>
              <div>
                <img src={box3_image.image} alt="" />
              </div>
            </div>

            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex  max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg">Intercity</h2>
                <p class="text-xs mt-2">
                  Get convenient, affordable outstation cabs anytime at your
                  door.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold">
                  Details
                </button>
              </div>

              <div>
                <img src={box2_image.image} alt="" />
              </div>
            </div>

            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex  max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg">Courier</h2>
                <p class="text-xs mt-2">
                  Uber makes same-day item delivery easier than ever.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold">
                  Details
                </button>
              </div>
              <div>
                <img src={box6_image.image} alt="" />
              </div>
            </div>

            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex  max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg">Rentals</h2>
                <p class="text-xs mt-2">
                  Request a trip for a block of time and make multiple stops.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold">
                  Details
                </button>
              </div>

              <div>
                <img src={box4_image.image} alt="" />
              </div>
            </div>

            <div class="bg-gray-100 p-6 rounded-xl shadow-md flex  max-w-3xl mx-auto">
              <div>
                <h2 class="font-semibold text-lg">Bike</h2>
                <p class="text-xs mt-2">
                  Get affordable motorbike rides in minutes at your doorstep.
                </p>
                <button class="mt-4 bg-white px-4 py-2 rounded-full shadow font-semibold ">
                  Details
                </button>
              </div>
              <div>
                <img src={box5_image.image} alt="" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center p-10 mx-auto gap-14 max-w-7xl lg:flex-row">
          {/* Left side - Text */}
          <div className="flex flex-col lg:text-left">
            <h1 className="text-4xl font-bold lg:text-4xl">
              Log in to see your account details
            </h1>
            <p className="mt-8 text-md">
              View past trip, tailored suggestions, support resources, and more.
            </p>
            <div className="flex flex-col gap-6 mt-6 lg:flex-row ">
              <button className="px-1 py-1 lg:py-1 xl:py-2  text-white bg-black rounded-xl w-[40vmin] text-base md:text-sm lg:text-lg ">
                Log in to your account
              </button>
              <h1 className="mt-2 mb-4 text-lg tracking-wide text-gray-800 border-b-2 border-gray-300 hover:border-gray-900">
                Create an account
              </h1>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="mt-8 lg:mt-0">
            <img
              src={box7_image.image}
              alt=""
              className="w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] rounded-xl object-cover"
            />
          </div>
        </div>

        {/* <div className="flex items-center gap-20 p-20 justify-evenly">
          <div className="items-center justify-center">
            <h1 className="text-4xl font-bold">
              Log in to see your account <br></br> details
            </h1>
            <p className="mt-8 text-lg">
              View past trip, tailored suggestions,support resources,<br></br>{" "}
              and more.
            </p>
            <div className="flex gap-6 mt-6">
              <button className="items-center justify-center px-4   text-white bg-black rounded-xl w-[36vmin] text-lg">
                log in to your account
              </button>
              <h1 className="mt-2 mb-4 text-lg tracking-wide text-gray-800 border-b-2 border-gray-300 hover:border-gray-900">
                Create an account
              </h1>
            </div>
          </div>
          <div>
            <img
              src={box7_image.image}
              alt=""
              className="object-cover h-100 w-[80vmin] shadow-xl"
            />
          </div>
        </div> */}
        <div>
          <h1 className="text-4xl font-bold ml-[22vmin]">Plan for later</h1>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 px-4 mt-6 xl:flex-row xl:px-16">
          {/* Left Section */}
          <div className="w-full max-w-[600px] xl:w-[60%] bg-[#9DCDD6] rounded-xl p-10 xl:h-[56vmin]">
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">
              Get your ride right
              <br />
              with Uber Reserve
            </h1>
            <p className="mb-4 text-lg font-semibold md:text-xl">
              Choose date and time
            </p>

            <div className="flex flex-col gap-4 mb-4 md:flex-row md:gap-6">
              {/* Date */}
              <div className="flex flex-col gap-2">
                <span className="text-gray-500">Date</span>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-100 text-gray-500 w-full md:w-[12rem]">
                  <BsCalendarEventFill className="text-black" />
                  Today
                </div>
              </div>

              {/* Time */}
              <div className="flex flex-col gap-2">
                <span className="text-gray-500">Time</span>
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-100 text-gray-500 w-full md:w-[12rem]">
                  <div className="flex items-center gap-2">
                    <FaClock className="text-black" />
                    Now
                  </div>
                  <FaChevronDown className="text-black" />
                </div>
              </div>
            </div>

            <button className="w-full md:w-[52vmin] h-12 mt-4 bg-black text-white text-lg font-semibold rounded-xl hover:bg-gray-800 transition">
              See prices
            </button>
          </div>

          {/* Right Section */}
          <div className="w-full max-w-[600px] xl:w-[40%] bg-white rounded-xl shadow-md p-6">
            <h2 className="mb-4 text-xl font-semibold">Benefits</h2>

            <div className="space-y-4">
              {/* Benefit Item 1 */}
              <div className="flex items-start gap-4">
                <BsCalendarEventFill size={24} className="mt-1 text-gray-600" />
                <p className="text-gray-800">
                  Choose your exact pickup time up to 90 days in advance.
                </p>
              </div>

              {/* Benefit Item 2 */}
              <div className="flex items-start gap-4">
                <FaClock size={24} className="mt-1 text-gray-600" />
                <p className="text-gray-800">
                  Extra wait time included to meet your ride.
                </p>
              </div>

              {/* Benefit Item 3 */}
              <div className="flex items-start gap-4">
                <BsListStars size={24} className="mt-1 text-gray-600" />
                <p className="text-gray-800">
                  Cancel at no charge up to 60 minutes in advance.
                </p>
              </div>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <a href="#" className="underline hover:text-gray-700">
                See terms
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse items-center justify-center gap-8 px-4 mx-auto mt-20 max-w-7xl xl:flex-row xl:gap-16 xl:px-8">
          {/* Left Side - Image */}
          <div className="flex justify-center w-full xl:w-1/2">
            <img
              src={box8_image.image}
              alt=""
              className="w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] rounded-xl object-cover"
            />
          </div>

          {/* Right Side - Text */}
          <div className="flex flex-col items-center w-full text-center xl:items-start xl:text-left xl:w-1/2">
            <h1 className="text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              Drive when you want, make what you need
            </h1>

            <p className="max-w-md mt-4 text-base leading-relaxed text-gray-700 sm:mt-6 sm:text-lg md:text-xl xl:max-w-lg">
              Earn money on your own schedule with deliveries, rides, or both.
              Use your own car or choose a rental through Uber — it’s flexible
              to fit your needs.
            </p>

            <div className="flex flex-col items-center gap-4 mt-6 sm:flex-row xl:items-left xl:justify-right">
              {/* Get started button */}
              <button className="px-6 py-3 font-medium text-white transition-colors duration-200 bg-black rounded-lg hover:bg-gray-800">
                Get started
              </button>

              {/* Sign in link */}
              <p className="text-center text-gray-800 xl:text-left">
                Already have an account?{" "}
                <a href="#" className="font-medium underline hover:text-black">
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 p-6 mx-auto mt-10 md:flex-row md:mt-20 md:gap-x-6 max-w-7xl">
          {/* Text Section */}
          <div className="flex flex-col justify-center w-full md:w-1/2 h-auto md:h-[50vmin] text-center md:text-left">
            {/* Heading */}
            <h1 className="text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              The Uber you know, reimagined for business
            </h1>

            {/* Body Text */}
            <p className="max-w-md mt-4 text-base leading-relaxed text-gray-700 sm:mt-6 sm:text-lg md:text-xl xl:max-w-lg">
              Uber for Business is a platform for managing global rides and
              meals,
              <br className="hidden sm:block" />
              and local deliveries, for companies of any size.
            </p>

            {/* Buttons/Links Container */}
            <div className="flex flex-col items-center justify-center mt-4 space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0 md:justify-start">
              <button className="px-6 py-3 font-medium text-white transition-colors duration-200 bg-black rounded-lg hover:bg-gray-800">
                Get started
              </button>

              <p className="text-gray-700 underline cursor-pointer hover:text-gray-400">
                Check out our solutions
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="flex justify-center w-full mb-6 md:w-1/2 md:justify-end md:mb-0">
            <img
              src={box9_image.image}
              alt="Uber business"
              className="w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse items-center gap-6 p-6 mx-auto mt-10 md:flex-row justify-evenly md:mt-20 max-w-7xl">
          {/* Image Section */}
          <div className="flex justify-center w-full md:w-1/2 md:justify-start">
            <img
              src={box10_image.image}
              alt="Car rental"
              className="w-full max-w-[500px] sm:max-w-[600px] md:max-w-[700px] rounded-xl object-cover"
            />
          </div>

          {/* Text Section */}
          <div className="flex flex-col justify-center w-full h-auto text-center md:w-1/2 md:text-left">
            {/* Heading */}
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
              Make money by renting out your car
            </h1>

            {/* Body Text */}
            <p className="mt-4 text-sm text-gray-700 sm:text-base md:text-lg">
              Connect with thousands of drivers and earn more per week with
              Uber’s free fleet management tools.
            </p>

            {/* Buttons Container */}
            <div className="flex justify-center mt-4 md:justify-start">
              <button className="px-6 py-3 font-medium text-white transition-colors duration-200 bg-black rounded-lg hover:bg-gray-800">
                Get started
              </button>
            </div>
          </div>
        </div>

        <div className="w-full bg-gray-100">
          <div className="px-4 py-10 mx-auto max-w-7xl">
            <h1 className="font-serif text-3xl font-bold text-center sm:text-4xl md:text-5xl md:text-left">
              It’s easier in the apps
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
