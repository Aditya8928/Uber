import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaAngleDown, FaBars, FaTimes } from "react-icons/fa";
import { IoGlobeSharp } from "react-icons/io5";

function Navbar() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [ENOpen, setENOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      {/* Navbar Container */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 text-white bg-black lg:px-10">
        {/* Left Side */}
        <ul className="flex items-center gap-6">
          <li
            className="font-mono text-2xl font-semibold cursor-pointer"
            onClick={() => navigate("/")}
          >
            Uber
          </li>

          {/* Desktop / Laptop Items 1024px+ */}
          <li
            className="hidden px-3 py-2 font-medium rounded-full cursor-pointer lg:block hover:bg-gray-900"
            onClick={() => navigate("/ride")}
          >
            Ride
          </li>
          <li
            className="hidden px-3 py-2 font-medium rounded-full cursor-pointer lg:block hover:bg-gray-900"
            onClick={() => navigate("/drive")}
          >
            Drive
          </li>
          <li className="hidden px-3 py-2 font-medium rounded-full cursor-pointer lg:block hover:bg-gray-900">
            Business
          </li>

          {/* About Dropdown */}
          <div className="relative hidden lg:block">
            <li
              onClick={() => setAboutOpen(!aboutOpen)}
              className="flex items-center gap-1 px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900"
            >
              About
              <FaAngleDown
                className={`mt-1 text-sm transition-transform duration-300 ${
                  aboutOpen ? "rotate-180" : ""
                }`}
              />
            </li>
            {aboutOpen && (
              <ul className="absolute left-0 z-10 py-2 mt-2 text-black bg-white rounded-lg shadow-lg w-52">
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">About us</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Our offerings</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">How Uber works</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Sustainability</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Explore →</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Newsroom</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Investor relations</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Autonomous</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Blog</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Careers</li>
              </ul>
            )}
          </div>
        </ul>

        {/* Right Side */}
        <ul className="items-center hidden gap-4 lg:flex">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setENOpen(!ENOpen)}
              className="flex items-center gap-1 px-3 py-2 text-white rounded-full hover:bg-gray-900"
            >
              <IoGlobeSharp /> EN
            </button>
            {ENOpen && (
              <>
                <div
                  onClick={() => setENOpen(false)}
                  className="fixed inset-0 bg-black bg-opacity-40"
                />
                <div className="fixed top-16 left-0 right-0 w-full h-[90vmin] bg-white rounded-lg shadow-lg">
                  <div className="flex items-center justify-between px-6 py-4 border-b">
                    <h2 className="text-2xl font-bold text-black">
                      Select your preferred language
                    </h2>
                    <button onClick={() => setENOpen(false)} className="text-3xl">
                      &times;
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-4 p-8 text-xl font-bold text-center text-black">
                    <span>বাংলা</span>
                    <span>English</span>
                    <span>हिन्दी</span>
                    <span>ಕನ್ನಡ</span>
                    <span>मराठी</span>
                    <span>தமிழ்</span>
                    <span>తెలుగు</span>
                    <span>اردو</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <li
            className="px-3 py-2 text-sm font-medium rounded-full cursor-pointer hover:bg-gray-900"
            onClick={() => navigate("/help")}
          >
            Help
          </li>
          <li
            className="px-3 py-2 text-sm font-medium rounded-full cursor-pointer hover:bg-gray-900"
            onClick={() => navigate("/login")}
          >
            Login
          </li>

          {/* Sign Up Dropdown */}
          <div className="relative">
            <button
              onClick={() => setSignUpOpen(!signUpOpen)}
              className="px-4 py-2 text-sm text-black bg-white rounded-full"
            >
              Sign Up
            </button>
            {signUpOpen && (
              <ul className="absolute right-0 w-56 py-2 mt-2 text-lg font-bold text-black bg-white shadow-xl rounded-xl">
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Ride</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Drive & deliver</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Uber Eats</li>
                <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">Business</li>
              </ul>
            )}
          </div>
        </ul>

        {/* Hamburger Menu for Mobile/Tablet */}
        <div className="lg:hidden">
          {menuOpen ? (
            <FaTimes
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <FaBars
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile/Tablet Menu */}
      {menuOpen && (
        <ul className="flex flex-col px-4 py-4 text-white bg-black lg:hidden">
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900" onClick={() => navigate("/ride")}>Ride</li>
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900" onClick={() => navigate("/drive")}>Drive</li>
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900">Business</li>
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900">About</li>
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900" onClick={() => navigate("/help")}>Help</li>
          <li className="px-3 py-2 cursor-pointer hover:bg-gray-900" onClick={() => navigate("/login")}>Login</li>
          <li>
            <button className="w-full px-4 py-2 mt-2 text-sm text-black bg-white rounded-full">
              Sign Up
            </button>
          </li>
        </ul>
      )}
    </>
  );
}

export default Navbar;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaAngleDown, FaBars, FaTimes } from "react-icons/fa";
// import { IoGlobeSharp } from "react-icons/io5";

// function Navbar() {
//   const [aboutOpen, setAboutOpen] = useState(false);
//   const [ENOpen, setENOpen] = useState(false);
//   const [signUpOpen, setSignUpOpen] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const navigate = useNavigate();

//   return (
//     <>
//       {/* Navbar Container */}
//       <div className="sticky top-0 z-50 flex items-center justify-between px-2 py-3 text-white bg-black md:px-10">
//         {/* Left Side */}
//         <ul className="flex items-center gap-6">
//           <li
//             className="font-mono text-2xl font-semibold cursor-pointer"
//             onClick={() => navigate("/")}
//           >
//             Uber
//           </li>
//           <li
//             className="hidden px-3 py-2 font-medium rounded-full cursor-pointer md:block hover:bg-gray-900"
//             onClick={() => navigate("/ride")}
//           >
//             Ride
//           </li>
//           <li
//             className="hidden px-3 py-2 font-medium rounded-full cursor-pointer md:block hover:bg-gray-900"
//             onClick={() => navigate("/drive")}
//           >
//             Drive
//           </li>
//           <li className="hidden px-3 py-2 font-medium rounded-full cursor-pointer md:block hover:bg-gray-900">
//             Business
//           </li>

//           {/* About Dropdown */}
//           <div className="relative hidden md:block">
//             <li
//               onClick={() => setAboutOpen(!aboutOpen)}
//               className="flex items-center gap-1 px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900"
//             >
//               About
//               <FaAngleDown
//                 className={`mt-1 text-sm transition-transform duration-300 ${
//                   aboutOpen ? "rotate-180" : ""
//                 }`}
//               />
//             </li>
//             {aboutOpen && (
//               <ul className="absolute left-0 z-10 py-2 mt-2 text-black bg-white rounded-lg shadow-lg w-52">
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   About us
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Our offerings
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   How Uber works
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Sustainability
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Explore →
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Newsroom
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Investor relations
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Autonomous
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Blog
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Careers
//                 </li>
//               </ul>
//             )}
//           </div>
//         </ul>

//         {/* Right Side */}
//         <ul className="items-center hidden gap-4 md:flex">
//           {/* Language Selector */}
//           <div className="relative">
//             <button
//               onClick={() => setENOpen(!ENOpen)}
//               className="flex items-center gap-1 px-3 py-2 text-white rounded-full hover:bg-gray-900"
//             >
//               <IoGlobeSharp /> EN
//             </button>

//             {ENOpen && (
//               <>
//                 {/* Overlay */}
//                 <div
//                   onClick={() => setENOpen(false)}
//                   className="fixed inset-0 bg-black bg-opacity-40"
//                 />
//                 {/* Modal */}
//                 <div className="fixed top-16 left-0 right-0 w-full h-[90vmin] bg-white rounded-lg shadow-lg transition duration-500 ease-out">
//                   <div className="flex items-center justify-between px-6 py-4 border-b">
//                     <h2 className="text-2xl font-bold text-black">
//                       Select your preferred language
//                     </h2>
//                     <button
//                       onClick={() => setENOpen(false)}
//                       className="text-3xl"
//                     >
//                       &times;
//                     </button>
//                   </div>
//                   <div className="grid grid-cols-4 gap-4 p-8 text-xl font-bold text-center text-black">
//                     <span>বাংলা</span>
//                     <span>English</span>
//                     <span>हिन्दी</span>
//                     <span>ಕನ್ನಡ</span>
//                     <span>मराठी</span>
//                     <span>தமிழ்</span>
//                     <span>తెలుగు</span>
//                     <span>اردو</span>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>

//           <li
//             className="px-3 py-2 text-sm font-medium rounded-full cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/help")}
//           >
//             Help
//           </li>
//           <li
//             className="px-3 py-2 text-sm font-medium rounded-full cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </li>

//           {/* Sign Up Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setSignUpOpen(!signUpOpen)}
//               className="px-4 py-2 text-sm text-black bg-white rounded-full"
//             >
//               Sign Up
//             </button>
//             {signUpOpen && (
//               <ul className="absolute right-0 w-56 py-2 mt-2 text-lg font-bold text-black bg-white shadow-xl rounded-xl">
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Ride
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Drive & deliver
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Uber Eats
//                 </li>
//                 <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
//                   Business
//                 </li>
//               </ul>
//             )}
//           </div>
//         </ul>

//         {/* Mobile Menu Button */}
//         <div className="lg:hidden">
//           {menuOpen ? (
//             <FaTimes
//               className="text-2xl cursor-pointer"
//               onClick={() => setMenuOpen(false)}
//             />
//           ) : (
//             <FaBars
//               className="text-2xl cursor-pointer"
//               onClick={() => setMenuOpen(true)}
//             />
//           )}
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {menuOpen && (
//         <ul className="flex flex-col px-4 py-4 text-white bg-black lg:hidden">
//           <li
//             className="px-3 py-2 cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/ride")}
//           >
//             Ride
//           </li>
//           <li
//             className="px-3 py-2 cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/drive")}
//           >
//             Drive
//           </li>
//           <li className="px-3 py-2 cursor-pointer hover:bg-gray-900">
//             Business
//           </li>
//           <li className="px-3 py-2 cursor-pointer hover:bg-gray-900">
//             About
//           </li>
//           <li
//             className="px-3 py-2 cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/help")}
//           >
//             Help
//           </li>
//           <li
//             className="px-3 py-2 cursor-pointer hover:bg-gray-900"
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </li>
//           <li>
//             <button className="w-full px-4 py-2 mt-2 text-sm text-black bg-white rounded-full">
//               Sign Up
//             </button>
//           </li>
//         </ul>
//       )}
//     </>
//   );
// }

// export default Navbar;










// // import { FaAngleDown } from "react-icons/fa6";
// // import { IoGlobeSharp } from "react-icons/io5";
// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // function Navbar() {
// //   const [open, setOpen] = useState(false); // About dropdown
// //   const [ENOpen, setENOpen] = useState(false); // Language modal
// //   const [signUpOpen, setSignUpOpen] = useState(false); // Signup dropdown

// //   const navigate = useNavigate();

// //   return (
// //     <>
// //       <div className="w-full h-[9vmin] bg-black text-white flex justify-around gap-[60vmin] sticky top-0">
// //         {/* Left Side Menu */}
// //         <div>
// //           <ul className="flex gap-1 p-4 place-items-start justify-items-start">
// //             <li
// //               className="mt-1 text-2xl font-semibold cursor-pointer"
// //               // onClick={() => navigate("/uber")}
// //             >
// //               Uber
// //             </li>
// //             <li
// //               className="px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900"
// //               onClick={() => navigate("/ride")}
// //             >
// //               Ride
// //             </li>
// //             <li
// //               className="px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900"
// //               onClick={() => navigate("/drive")}
// //             >
// //               Drive
// //             </li>
// //             <li className="px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900">
// //               Business
// //             </li>

// //             {/* About Dropdown */}
// //             <div className="relative">
// //               <li
// //                 onClick={() => setOpen(!open)}
// //                 className="flex items-center gap-1 px-3 py-2 font-medium rounded-full cursor-pointer hover:bg-gray-900"
// //               >
// //                 About{" "}
// //                 <FaAngleDown
// //                   className={`mt-1 text-sm transition-transform duration-300 ${
// //                     open ? "rotate-180" : ""
// //                   }`}
// //                 />
// //               </li>

// //               {open && (
// //                 <div className="absolute left-0 z-50 mt-6 text-base shadow-lg bg-white text-[#757575] w-52 rounded-xl">
// //                   <ul className="py-2">
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       About us
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Our offerings
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       How Uber works
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Sustainability
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Explore →
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Newsroom
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Investor relations
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Autonomous
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Blog
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Careers
// //                     </li>
// //                   </ul>
// //                 </div>
// //               )}
// //             </div>
// //           </ul>
// //         </div>

// //         {/* Right Side Menu */}
// //         <div>
// //           <ul className="flex items-center justify-center gap-2 p-3 cursor-pointer">
// //             {/* Language Modal */}
// //             <div className="relative">
// //               <div className="flex items-center justify-center">
// //                 <button
// //                   onClick={() => setENOpen(!ENOpen)}
// //                   className="flex items-center justify-center gap-1 px-3 py-2 mt-1 text-white bg-black rounded-full hover:bg-gray-900"
// //                 >
// //                   <IoGlobeSharp />
// //                   EN
// //                 </button>
// //               </div>

// //               {ENOpen && (
// //                 <>
// //                   {/* Overlay */}
// //                   <div
// //                     onClick={() => setENOpen(false)}
// //                     className="fixed inset-0 bg-black bg-opacity-40"
// //                   />
// //                   {/* Modal */}
// //                   <div
// //                     className={`fixed top-16 left-0 right-0  w-full h-[90vmin]  bg-white rounded-lg shadow-lg  transform transition-transform duration-500 ease-out ${
// //                       ENOpen
// //                         ? "translate-y-0 opacity-100"
// //                         : "-translate-y-full opacity-0"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-4">
// //                       <h2 className="text-3xl font-bold text-black p-28 ">
// //                         Select your preferred language
// //                       </h2>
// //                       <button
// //                         onClick={() => setENOpen(false)}
// //                         className="text-2xl"
// //                       >
// //                         &times;
// //                       </button>
// //                     </div>
// //                     <div>

// //                       <div className="grid grid-cols-4 gap-4 text-xl font-bold text-center text-black">
// //                         <span>বাংলা</span>
// //                         <span>English</span>
// //                         <span>हिन्दी</span>
// //                         <span>ಕನ್ನಡ</span>
// //                         <span>मराठी</span>
// //                         <span>தமிழ்</span>
// //                         <span>తెలుగు</span>
// //                         <span>اردو</span>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </>
// //               )}
// //             </div>

// //             <li className="px-3 py-2 mt-1 text-sm font-medium rounded-full hover:bg-gray-900"
// //             onClick={()=> navigate("/help")}
// //             >
// //               Help
// //             </li>
// //             <li
// //               className="px-3 py-2 mt-1 text-sm font-medium rounded-full cursor-pointer hover:bg-gray-900"
// //               onClick={() => navigate("/Login")}
// //             >
// //               Login
// //             </li>

// //             {/* Sign Up Dropdown */}
// //             <div className="relative">
// //               <li
// //                 onClick={() => setSignUpOpen(!signUpOpen)}
// //                 className="flex items-center font-medium cursor-pointer"
// //               >
// //                 <button className="items-center px-3 py-2 text-sm text-black bg-white rounded-full">
// //                   Sign Up
// //                 </button>
// //               </li>

// //               {signUpOpen && (
// //                 <div className="absolute right-0 w-56 mt-6 text-base text-black bg-white shadow-xl top-10 rounded-xl">
// //                   <ul className="py-2 text-lg font-bold">
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Ride
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Drive & deliver
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Uber Eats
// //                     </li>
// //                     <li className="px-4 py-2 cursor-pointer hover:bg-gray-100">
// //                       Business
// //                     </li>
// //                   </ul>
// //                 </div>
// //               )}
// //             </div>
// //           </ul>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default Navbar;


