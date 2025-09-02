// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar.jsx";
// import Footer from "./components/Footer.jsx";

// import Home from "./pages/Home.jsx";
// import PlantInfo from "./pages/PlantInfo.jsx";
// import PlantDetail from "./pages/PlantDetail.jsx";
// import VirtualTour from "./pages/VirtualTour.jsx";
// //import ThreeDModels from "./pages/ThreeDModels.jsx";
// import Login from "./pages/Login.jsx";
// import Signup from "./pages/Signup.jsx";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/" element={<PlantInfo />} />
//         <Route path="/plants/:id" element={<PlantDetail />} />
//         <Route path="/virtual-tour" element={<VirtualTour />} />
//         {/* <Route path="/3d-models" element={<ThreeDModels />} /> */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//       <Footer />
//     </>
//   );
// }

// export default App;


import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ThreeDModels from "./pages/ThreeDModels.jsx";

import Home from "./pages/Home.jsx";
import PlantInfo from "./pages/PlantInfo.jsx";
import PlantDetail from "./pages/PlantDetail.jsx";
import VirtualTour from "./pages/VirtualTour.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<PlantInfo />} /> {/* ✅ Correct route */}
        <Route path="/plants/:id" element={<PlantDetail />} />
        <Route path="/virtual-tour" element={<VirtualTour />} />
         <Route path="/3d-models" element={<ThreeDModels />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;

