

// import React, { useState } from "react";
// import "../styles/PlantInfo.css";
// import plants from "../data/plants.json";

// function PlantInfo() {
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredPlants = plants.filter((plant) =>
//     plant.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="plant-info-container">
//       <h1>Medicinal Plants</h1>

//       {/* 🔍 Search Bar */}
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="Search by plant name..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       <div className="plant-grid">
//         {filteredPlants.length > 0 ? (
//           filteredPlants.map((plant, index) => (
//             <div key={index} className="flip-card">
//               <div className="flip-card-inner">
//                 <div className="flip-card-front">
//                   <img
//                     src={`/assets/images/${plant.images[0]}`}
//                     alt={plant.name}
//                     className="plant-image"
//                   />
//                   <h2>{plant.name}</h2>
//                 </div>
//                 <div className="flip-card-back">
//                   <h2>{plant.name}</h2>
//                   <p><strong>Scientific Name:</strong> {plant.scientificName}</p>
//                   <p><strong>Benefits:</strong> {plant.benefits}</p>
                  
//                   <p><strong>Category:</strong> {plant.category}</p>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="no-results">No data found for "{searchTerm}"</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default PlantInfo;




import React, { useState } from "react";
import "../styles/PlantInfo.css";
import plants from "../data/plants.json";

// Dynamically import all images from assets/images
const images = import.meta.glob('../assets/plants/images/*.{png,jpg,jpeg}', { eager: true });

function getImageUrl(filename) {
  const matched = Object.entries(images).find(([path]) => path.includes(filename));
  return matched ? matched[1].default : '';
}

function PlantInfo() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="plant-info-container">
      <h1>Medicinal Plants</h1>

      {/* 🔍 Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by plant name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="plant-grid">
        {filteredPlants.length > 0 ? (
          filteredPlants.map((plant, index) => (
            <div key={index} className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <img
                    src={getImageUrl(plant.images[0])}
                    alt={plant.name}
                    className="plant-image"
                  />
                  <h2>{plant.name}</h2>
                </div>
                <div className="flip-card-back">
                  <h2>{plant.name}</h2>
                  <p><strong>Scientific Name:</strong> {plant.scientificName}</p>
                  <p><strong>Benefits:</strong> {plant.benefits.join(", ")}</p>
                  <p><strong>Category:</strong> {plant.category}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No data found for "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
}

export default PlantInfo;

