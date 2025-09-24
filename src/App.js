
import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Ride from "./screen/Ride/Ride";
import Home from "./screen/Home/Home";
import Drive from "./screen/Drive/Drive";
import Foter from "./components/Foter";
import Login from "./screen/Login/Login";
import Help from "./screen/Help/Help";
// import EN from "./screen/EN/EN";

function App() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ride" element={<Ride />} />
        <Route path="/drive" element={<Drive />} />
        <Route path="/login" element={<Login />} />
        < Route path="/help" element={< Help/>}/>
        {/* < Route path="/EN" element={< EN/>}/> */}

      </Routes>

      {/* ✅ Footer sirf tabhi dikhega jab path "/drive" nahi ho */}
     {location.pathname !== "/drive" && location.pathname !== "/ride" && location.pathname !== "/Login" &&<Foter />}

      
    </>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

export default AppWrapper;



// import logo from "./logo.svg";
// import "./App.css";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Ride from "./screen/Ride/Ride";
// import Home from "./screen/Home/Home";
// import Drive from"./screen/Drive/Drive";
// import Foter from"./components/Foter";
// function App() {
//   return ( 
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home />} />,
//           <Route path="/ride" element={<Ride />} />,
//           <Route path="/drive" element={<Drive />} />,
          

          
        
       
//         </Routes>
//          < Foter/>
//           < Navbar /> 
       
//       </BrowserRouter>
      
        
       
       
       
   
//     </>
//   );
// }

// export default App;
