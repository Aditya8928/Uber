import React from "react";
import Navbar from "../../components/Navbar";
import {
  box11_image,
  box12_image,
  box13_image,
} from "../../assets/media/MediaCall";

const Drive = () => {
  return (
    <>
      {/* <Navbar /> */}
      {/* Top Bar */}
      <div className="px-4 py-4 text-white bg-black">
        <h1
          className="font-mono text-2xl font-semibold cursor-pointer sm:text-3xl md:text-4xl"
          // onClick={() => navigate("/uber")}
        >
          Uber
        </h1>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md p-6 mx-auto my-8 bg-white rounded-lg shadow-md sm:p-8 md:my-12">
        <h2 className="mb-6 text-xl font-bold text-center sm:text-2xl md:text-3xl">
          What's your phone number or email?
        </h2>

        {/* Input + Continue */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter phone number or email"
            className="w-full px-4 py-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black sm:text-base"
          />

          <button className="w-full px-4 py-3 mt-4 text-sm font-semibold text-white transition bg-black rounded-md sm:text-base hover:bg-gray-900">
            Continue
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-sm text-gray-500 sm:text-base">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-4">
          {/* Google button */}
          <button className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-black transition bg-gray-100 border border-gray-300 rounded-md sm:text-base hover:bg-gray-200">
            <img
              src={box11_image.image}
              alt="Google"
              className="w-5 h-5 mr-3"
            />
            Continue with Google
          </button>

          {/* Apple button */}
          <button className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-black transition bg-gray-100 border border-gray-300 rounded-md sm:text-base hover:bg-gray-200">
            <img
              src={box12_image.image}
              alt="Apple"
              className="w-5 h-5 mr-3"
            />
            Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-sm text-gray-500 sm:text-base">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* QR Code button */}
        <button className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-black transition bg-gray-100 border border-gray-300 rounded-md sm:text-base hover:bg-gray-200">
          <img
            src={box13_image.image}
            alt="QR Code"
            className="w-5 h-5 mr-3"
          />
          Log in with QR code
        </button>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-center text-gray-500 sm:text-sm">
          By continuing, you agree to calls, including by autodialler, WhatsApp
          or texts from Uber and its affiliates.
        </p>
      </div>
    </>
  );
};

export default Drive;




// import React from "react";
// import Navbar from "../../components/Navbar";
// import {
//   box11_image,
//   box12_image,
//   box13_image,
// } from "../../assets/media/MediaCall";


// const Drive = () => {
//   return (
//     <>
//       {/* <Navbar /> */}
//     <div>
     
//     <div className="items-center px-2 py-4 text-white bg-black max-auto">
//        <h1 className="px-10 mb-2 font-mono text-3xl font-semibold cursor-pointer "
//               // onClick={() => navigate("/uber")}
//             >Uber</h1>
//     </div>
      
//     </div>
//       <div className="max-w-md p-8 mx-auto bg-white rounded-lg">
//         <h2 className="mb-6 text-2xl font-bold text-center">
//           What's your phone number or email?
//         </h2>

//         <div className="space-y-4">
//           <input
//             type="text"
//             placeholder="Enter phone number or email"
//             className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
//           />

//           <button className="w-full px-4 py-3 mt-4 font-semibold text-white bg-black rounded-md">
//             Continue
//           </button>
//         </div>

//         <div className="flex items-center my-6">
//           <div className="flex-grow border-t border-gray-300"></div>
//           <span className="mx-4 text-gray-500">or</span>
//           <div className="flex-grow border-t border-gray-300"></div>
//         </div>

//         <div className="space-y-4">
//           {/* Google button */}
//           <button className="flex items-center justify-center w-full px-4 py-3 font-semibold text-black bg-gray-100 border border-gray-300 rounded-md">
//             <img
//               src={box11_image.image}
//               alt="Google"
//               className="w-5 h-5 mr-3"
//             />
//             Continue with Google
//           </button>

//           {/* Apple button */}
//           <button className="flex items-center justify-center w-full px-4 py-3 font-semibold text-black bg-gray-100 border border-gray-300 rounded-md">
//             <img
//               src={box12_image.image}
//               alt="Apple"
//               className="w-5 h-5 mr-3"
//             />
//             Continue with Apple
//           </button>
//         </div>

//         <div className="flex items-center my-6">
//           <div className="flex-grow border-t border-gray-300"></div>
//           <span className="mx-4 text-gray-500">or</span>
//           <div className="flex-grow border-t border-gray-300"></div>
//         </div>

//         {/* QR Code button */}
//         <button className="flex items-center justify-center w-full px-4 py-3 font-semibold text-black bg-gray-100 border border-gray-300 rounded-md">
//           <img
//             src={box13_image.image}
//             alt="QR Code"
//             className="w-5 h-5 mr-3"
//           />
//           Log in with QR code
//         </button>

//         <p className="mt-6 text-xs text-center text-gray-500">
//           By continuing, you agree to calls, including by autodialler, WhatsApp
//           or texts from Uber and its affiliates.
//         </p>
//       </div>

     

//     </>
//   );
// };

// export default Drive;
