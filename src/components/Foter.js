import React from "react";
import { useLocation } from "react-router-dom"; // 🔹 Import for route check
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutubeSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

function Foter() {
  const location = useLocation(); // 🔹 Get current route

  return (
    <>
      <footer
        className={`${
          location.pathname === "/drive" ? "print:hidden" : "print:block"
        } px-6 py-12 text-gray-400 bg-black`}
      >
        <div className="mx-auto max-w-7xl">
          {/* Top Section */}
          <div className="flex flex-col pb-8 border-b border-gray-700 md:flex-row md:justify-between md:items-center">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl font-bold text-white">Uber</h1>
              <p className="mt-2 text-sm">Visit Help Center</p>
            </div>
          </div>

          {/* Middle Section - Link Columns */}
          <div className="grid grid-cols-2 gap-8 py-20 md:grid-cols-4">
            {/* Company Column */}
            <div className="space-y-4">
              <h3 className="mb-2 font-semibold text-white">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About us</a></li>
                <li><a href="#" className="hover:text-white">Our offerings</a></li>
                <li><a href="#" className="hover:text-white">Newsroom</a></li>
                <li><a href="#" className="hover:text-white">Investors</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>

            {/* Products Column */}
            <div className="space-y-4">
              <h3 className="mb-2 font-semibold text-white">Products</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Ride</a></li>
                <li><a href="#" className="hover:text-white">Drive</a></li>
                <li><a href="#" className="hover:text-white">Eat</a></li>
                <li><a href="#" className="hover:text-white">Uber for Business</a></li>
                <li><a href="#" className="hover:text-white">Uber Freight</a></li>
                <li><a href="#" className="hover:text-white">Gift Cards</a></li>
                <li><a href="#" className="hover:text-white">Uber Health</a></li>
              </ul>
            </div>

            {/* Global Citizenship Column */}
            <div className="space-y-4">
              <h3 className="mb-2 font-semibold text-white">Global citizenship</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Safety</a></li>
                <li><a href="#" className="hover:text-white">Sustainability</a></li>
              </ul>
            </div>

            {/* Travel Column */}
            <div className="space-y-4">
              <h3 className="mb-2 font-semibold text-white">Travel</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Reserve</a></li>
                <li><a href="#" className="hover:text-white">Airports</a></li>
                <li><a href="#" className="hover:text-white">Cities</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col pt-8 border-t border-gray-700 md:flex-row md:justify-between md:items-center">
            {/* Social Icons */}
            <div className="flex mb-4 space-x-4 text-xl md:mb-0">
              <a href="#" aria-label="Facebook" className="hover:text-white"><FaFacebookSquare /></a>
              <a href="#" aria-label="Twitter" className="hover:text-white"><FaTwitter /></a>
              <a href="#" aria-label="Youtube" className="hover:text-white"><FaYoutubeSquare /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-white"><FaLinkedin /></a>
              <a href="#" aria-label="Instagram" className="hover:text-white"><FaInstagram /></a>
            </div>

            {/* Language and Location */}
            <div className="flex items-center mb-4 space-x-6 text-sm md:mb-0">
              <span>English</span>
              <span>Lucknow</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Foter;

// import React from "react";
// // import { useLocation, useNavigate, useNavigation } from "react-router-dom";
// import { FaFacebookSquare } from "react-icons/fa";
// import { FaTwitter } from "react-icons/fa";
// import { FaYoutubeSquare } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa";
// import { FaInstagram } from "react-icons/fa6";
// import { IoLocationOutline } from "react-icons/io5";

// function Foter() {
//     // const navigate = useNavigate();
//   return (
//     <>
      

     
    
//       <footer className="px-6 py-12 text-gray-400 bg-black">
//       <div className="mx-auto max-w-7xl">

//         {/* Top Section */}
//         <div className="flex flex-col pb-8 border-b border-gray-700 md:flex-row md:justify-between md:items-center">
//           <div className="mb-4 md:mb-0">
//             <h1 className="text-3xl font-bold text-white">Uber</h1>
//             <p className="mt-2 text-sm">Visit Help Center</p>
//           </div>
//         </div>

//         {/* Middle Section - Link Columns */}
//         <div className="grid grid-cols-2 gap-8 py-20 md:grid-cols-4">
//           {/* Company Column */}
//           <div className="space-y-4">
//             <h3 className="mb-2 font-semibold text-white">Company</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-white">About us</a></li>
//               <li><a href="#" className="hover:text-white">Our offerings</a></li>
//               <li><a href="#" className="hover:text-white">Newsroom</a></li>
//               <li><a href="#" className="hover:text-white">Investors</a></li>
//               <li><a href="#" className="hover:text-white">Blog</a></li>
//               <li><a href="#" className="hover:text-white">Careers</a></li>
//             </ul>
//           </div>

//           {/* Products Column */}
//           <div className="space-y-4">
//             <h3 className="mb-2 font-semibold text-white">Products</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-white">Ride</a></li>
//               <li><a href="#" className="hover:text-white">Drive</a></li>
//               <li><a href="#" className="hover:text-white">Eat</a></li>
//               <li><a href="#" className="hover:text-white">Uber for Business</a></li>
//               <li><a href="#" className="hover:text-white">Uber Freight</a></li>
//               <li><a href="#" className="hover:text-white">Gift Cards</a></li>
//               <li><a href="#" className="hover:text-white">Uber Health</a></li>
//             </ul>
//           </div>

//           {/* Global Citizenship Column */}
//           <div className="space-y-4">
//             <h3 className="mb-2 font-semibold text-white">Global citizenship</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-white">Safety</a></li>
//               <li><a href="#" className="hover:text-white">Sustainability</a></li>
//             </ul>
//           </div>
          
//           {/* Travel Column */}
//           <div className="space-y-4">
//             <h3 className="mb-2 font-semibold text-white">Travel</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-white">Reserve</a></li>
//               <li><a href="#" className="hover:text-white">Airports</a></li>
//               <li><a href="#" className="hover:text-white">Cities</a></li>
//             </ul>
//           </div>
//         </div>

//         {/* Bottom Section - Social Icons and App Links */}
//         <div className="flex flex-col pt-8 border-t border-gray-700 md:flex-row md:justify-between md:items-center">
//           {/* Social Icons */}
//           <div className="flex mb-4 space-x-4 text-xl md:mb-0">
//             <a href="#" aria-label="Facebook" className="hover:text-white"><FaFacebookSquare /></a>
//             <a href="#" aria-label="Twitter" className="hover:text-white"><FaTwitter /></a>
//             <a href="#" aria-label="Youtube" className="hover:text-white"><FaYoutubeSquare /></a>
//             <a href="#" aria-label="LinkedIn" className="hover:text-white"><FaLinkedin /></a>
//             <a href="#" aria-label="Instagram" className="hover:text-white"><FaInstagram /></a>
//           </div>

//           {/* Language and Location */}
//           <div className="flex items-center mb-4 space-x-6 text-sm md:mb-0">
//             <span>
                
//                 English</span>
//             <span>
               
//                 Lucknow</span>
//           </div>

//           {/* App Store Links */}
//           {/* <div className="flex space-x-2">
//             <a href="#" aria-label="Get it on Google Play">
//               <img src="path/to/google-play-badge.png" alt="Google Play" className="w-auto h-8" />
//             </a>
//             <a href="#" aria-label="Download on the App Store">
//               <img src="path/to/app-store-badge.png" alt="App Store" className="w-auto h-8" />
//             </a>
//           </div> */}
//         </div>
//       </div>
//     </footer>
//     </>
//   );
// }

// export default Foter;
