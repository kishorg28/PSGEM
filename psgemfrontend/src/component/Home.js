import React, { useEffect, useState } from 'react'; // Import useEffect and useState
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Footer from './Footer';
import HomeGallery from './Homegallery'; // Import the HomeGallery component
import './Home.css';

const Home = () => {
  const [sliderImages, setSliderImages] = useState([]); // State to hold slider images
  const [galleryImages, setGalleryImages] = useState([]); // State to hold gallery images
  const [loadingSlider, setLoadingSlider] = useState(true); // State to manage slider loading
  const [loadingGallery, setLoadingGallery] = useState(true); // State to manage gallery loading

  // Fetch carousel images
  useEffect(() => {
    const fetchCarouselImages = async () => {
      try {
        const response = await fetch('http://localhost:5000/carosel'); // Adjust the URL based on your backend API
        const data = await response.json();
        const urls = data.map(carousel => carousel.img); // Extract image URLs
        setSliderImages(urls); // Set the fetched URLs into state
      } catch (error) {
        console.error('Error fetching carousel images:', error);
      } finally {
        setLoadingSlider(false); // Set loading to false once the fetch is complete
      }
    };

    fetchCarouselImages(); // Call the fetch function
  }, []); // Empty dependency array to run only once on mount

  // Fetch gallery images
  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const response = await fetch('http://localhost:5000/galleryhome'); // Adjust the URL for gallery images
        const data = await response.json();
        const urls = data.map(gallery => gallery.img); // Extract image URLs
        setGalleryImages(urls); // Set the fetched URLs into state
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      } finally {
        setLoadingGallery(false); // Set loading to false once the fetch is complete
      }
    };

    fetchGalleryImages(); // Call the fetch function
  }, []); // Empty dependency array to run only once on mount

  const EventCarousel = () => {
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
      ]
    };

    return (
      <section className="home-event-carousel">
        <h2>Upcoming Events</h2>
        {loadingSlider ? (
          <p>Loading...</p>
        ) : (
          <Slider {...settings}>
            {sliderImages.map((url, index) => (
              <div key={index}><img src={url} alt={`Slide ${index + 1}`} /></div>
            ))}
          </Slider>
        )}
      </section>
    );
  };

  const CustomImage = () => (
    <section className="home-custom-image">
      <img src={`${process.env.PUBLIC_URL}/images/Component 8.png`} alt="INTRAMS’23" />
    </section>
  );

  return (
    <div className='home'>
      <EventCarousel />
      
      {/* Gallery section */}
      <section className="home-gallery-section">
        {loadingGallery ? ( // Show loading text or spinner while loading gallery
          <p>Loading gallery...</p>
        ) : (
          <HomeGallery images={galleryImages} /> 
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Home;
