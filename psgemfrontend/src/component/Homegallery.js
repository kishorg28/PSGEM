// src/components/homegallery.js
import React, { useState } from 'react';
import './Homegallery.css'; // You can keep the CSS file name as is or rename it to `homegallery.css` if preferred

const HomeGallery = ({ images }) => { // Updated component name
  const [currentIndex, setCurrentIndex] = useState(0);
  const imagesPerPage = 6;

  const nextImages = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + imagesPerPage < images.length ? prevIndex + imagesPerPage : 0
    );
  };

  const prevImages = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - imagesPerPage >= 0 ? prevIndex - imagesPerPage : images.length - imagesPerPage
    );
  };

  const displayedImages = images.slice(currentIndex, currentIndex + imagesPerPage);

  return (
    <div className="home-gallery-container">
      <div className="home-gallery-label">
        <h2>Gallery</h2>
      </div>
      <button onClick={prevImages} className="arrow-btn left-arrow">&lt;</button>
      <div className="image-grid">
        {displayedImages.map((img, idx) => (
          <img key={idx} src={img} alt={`gallery-img-${idx}`} className="gallery-img" />
        ))}
      </div>
      <button onClick={nextImages} className="arrow-btn right-arrow">&gt;</button>
    </div>
  );
};

export default HomeGallery;
