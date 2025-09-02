






import React from "react";
import "@google/model-viewer";
import neemTree from "../assets/plants/neem_tree.glb?url";
import aloeVera from "../assets/plants/model/aloe_vera.glb?url";
import echinacea from "../assets/plants/model/echinacea.glb?url";
import chamomile from "../assets/plants/model/chamomile.glb?url";
import rosemary from "../assets/plants/model/rosemary.glb?url";
import "../styles/ThreeDModels.css";

// Sample data to loop through
const plantModels = [
  {
    name: "Neem Tree",
    src: neemTree,
    scientific: "Azadirachta indica",
    fact: "Every part of the Neem tree – leaves, bark, seeds, and even twigs – has medicinal value. It's often called the 'Village Pharmacy' in India.",
    products: "Neem Face Wash, Neem Capsules, Neem Oil, Neem Toothpaste, Herbal Soap, Anti-dandruff Hair Oil",
    homeRemedies: "Neem leaves are boiled to create a detoxifying drink; its paste is applied to acne, eczema, and wounds; and Neem oil is used as a mosquito repellent and for scalp infections.",
    ayurveda: "Used in Panchakarma therapies for blood purification, to balance Pitta and Kapha doshas, and as an anti-inflammatory and antimicrobial agent.",
    icon: "🌿"
  },
  {
    name: "Aloe Vera",
    src: aloeVera,
    scientific: "Aloe barbadensis miller",
    fact: "Aloe Vera gel contains over 75 active compounds including vitamins, minerals, amino acids, and enzymes.",
    products: "Aloe Vera Gel, Aloe Juice, Aloe Face Mask, Moisturizing Lotion, Sunburn Relief Gel, Hair Conditioner",
    homeRemedies: "Used on burns, sunburns, as juice for digestion, or on skin and hair for hydration.",
    ayurveda: "Used to pacify Pitta dosha, treat skin disorders, support digestion and healing.",
    icon: "🍃"
  },
  {
    name: "Echinacea",
    src: echinacea,
    scientific: "Echinacea purpurea",
    fact: "Echinacea is known as the Purple Coneflower and used for immunity.",
    products: "Echinacea Supplements, Immune Support Capsules, Herbal Tea, Throat Lozenges",
    homeRemedies: "Tea for immunity; root tincture for cold; applied to wounds.",
    ayurveda: "Used to strengthen Ojas, balance Kapha, and support lymphatic health.",
    icon: "🌸"
  },
  {
    name: "Chamomile",
    src: chamomile,
    scientific: "Matricaria chamomilla",
    fact: "Chamomile is known as the 'plant doctor' and has calming effects.",
    products: "Chamomile Tea, Sleep Aid Capsules, Calming Essential Oil, Baby Products",
    homeRemedies: "Tea for anxiety, eye compress, and skin relief.",
    ayurveda: "Pacifies Vata and Pitta, improves sleep and digestion.",
    icon: "🌼"
  },
  {
    name: "Rosemary",
    src: rosemary,
    scientific: "Rosmarinus officinalis",
    fact: "Rosemary is called the 'herb of remembrance' and improves memory.",
    products: "Rosemary Oil, Memory Capsules, Hair Oil, Culinary Seasoning",
    homeRemedies: "Scalp massage, memory tea, respiratory steam.",
    ayurveda: "Stimulates Agni, supports brain, improves circulation.",
    icon: "🌿"
  },
];

function ThreeDModels() {
  return (
    <div className="three-d-models-container">
      <h1>🌿 3D Plant Models</h1>
      <div className="models-grid">
        {plantModels.map((plant, index) => (
          <div key={plant.name} className="model-card">
            <div className="card-header">
              <span className="plant-icon">{plant.icon}</span>
              <h2>{plant.name}</h2>
            </div>
            
            <model-viewer
              src={plant.src}
              alt={`3D model of ${plant.name}`}
              auto-rotate
              camera-controls
              shadow-intensity="1"
              class="model-viewer"
            ></model-viewer>
            
            <div className="model-info">
              <p className="scientific-name">
                <span className="info-icon">🔬</span>
                <strong>Scientific Name:</strong> {plant.scientific}
              </p>
              <p className="fact">
                <span className="info-icon">💡</span>
                <strong>Interesting Fact:</strong> {plant.fact}
              </p>
              <p className="products">
                <span className="info-icon">🛍️</span>
                <strong>Popular Products:</strong> {plant.products}
              </p>
              <p className="remedies">
                <span className="info-icon">🏠</span>
                <strong>Home Remedies:</strong> {plant.homeRemedies}
              </p>
              <p className="ayurveda">
                <span className="info-icon">🕉️</span>
                <strong>Ayurvedic Uses:</strong> {plant.ayurveda}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ThreeDModels;


