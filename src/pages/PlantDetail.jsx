import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function PlantDetail() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    async function fetchPlant() {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/plants/${id}`);
        setPlant(res.data);
      } catch (err) {
        console.error("Error fetching plant:", err);
      }
    }

    if (id) fetchPlant();
  }, [id]);

  if (!plant) return <p>Loading plant details...</p>;

  return (
    <div className="plant-detail">
      <h2>{plant.name}</h2>
      <p><b>Scientific Name:</b> {plant.scientificName}</p>
      <p><b>Category:</b> {plant.category}</p>
      <p><b>Description:</b> {plant.description}</p>
      <h4>Benefits</h4>
      <ul>
        {plant.benefits.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
      <div className="images">
        {plant.images.map((img, i) => <img key={i} src={img} alt={plant.name} />)}
      </div>
    </div>
  );
}

export default PlantDetail;
