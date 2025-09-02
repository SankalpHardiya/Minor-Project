import React from "react";
import "../styles/VirtualTour.css";

function VirtualTour() {
  return (
    <div className="virtual-tour-container">
      <h1>Virtual Tour of the Herbal Garden</h1>
      <div className="video-card">
        <div className="video-wrapper">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/osbv3EEAweQ?start=29&autoplay=1&cc_load_policy=0"
            title="Herbal Garden Virtual Tour"
            frameBorder="0"
            allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="video-info">
         <h2>Explore Lloyd Botanical Garden, Darjeeling</h2>
<p>
  Take a guided virtual tour through the iconic Lloyd Botanical Garden in Darjeeling, home to a rare collection of Himalayan flora and a serene escape into nature's beauty and biodiversity.
</p>

        </div>
      </div>
    </div>
  );
}

export default VirtualTour;
