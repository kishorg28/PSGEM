import React, { useState } from 'react';
import './Wingdet.css'; // Ensure to create and link the CSS file
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

const ImageTextCard = ({ imageSrc, name, position, year, dept, reverse }) => {
  return (
    <div className={`image-text-card ${reverse ? 'reverse' : ''}`}>
      <div className="text-section">
        <h2>{name}</h2>
        <div>{position}</div>
        <div>{year}</div>
        <div>{dept}</div>
      </div>
      <div className="image-section">
        <img src={imageSrc} alt="Person" />
      </div>
    </div>
  );
};

const Wingdet = () => {
  const location = useLocation();
  const { clubName, imageSrc } = location.state || {}; // Get the passed state (club name and image)
  
  return (
    <div className="club-card-container">
      <div className="club-card-header">
        <img className="background-image" src="/images/gitbanner.gif" alt="Background" />
      </div>
      <div className="club-card-body">
        <div className="club-info">
          <img className="club-logo" src="/images/finger.png" alt="Club Logo" />
          <div className="club-details">
            <h2 className="club-name">Cyber Security</h2>
            <h2 className="college-name">PSG College of Technology - Coimbatore</h2>
            <div className="member-info">
              <span className="member-icon">👤</span> 
              <span className="member-count1">112</span>
            </div>
            <p className="club-description">
              The Cyber Security Club fosters a community of learners passionate about safeguarding digital assets. Members explore cybersecurity practices, ethical hacking, and risk management through workshops, challenges, and collaborative projects to enhance their skills in protecting information systems.
            </p>
          </div>
        </div>
      </div>

      <div className="image-text-card-wrapper">
        <ImageTextCard 
          imageSrc="/images/manoj.jpg" 
          name="Ponmanoj P" 
          position="Joint Secretary"
          year="3rd Year"
          dept="BE Computer Science(AI & ML)"
          reverse={false}
        />
        <ImageTextCard 
          imageSrc="/images/profile.jpg" 
          name="Manish V" 
          position="Executive"
          year="3rd Year"
          dept="BE Computer Science(AI & ML)"
          reverse={true}
        />
      </div>
      
      <ClubWings />
      <Footer />
    </div>
  );
};

const Card = ({ frontContent, backContent, backgroundImage }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="card-container" onClick={handleClick}>
      <div className={`card ${isFlipped ? 'flipped' : ''}`}>
        {/* Card Front */}
        <div 
          className="card-front" 
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          {frontContent}
        </div>

        {/* Card Back */}
        <div 
          className="card-back" 
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          {backContent}
        </div>
      </div>
    </div>
  );
};

// Dynamic wings data
const wingsData = [
  {
    name: 'Photography',
    head: 'Chandrkanth R M',
    memberCount: 24,
    description: 'The Photography Wing of the club fosters creativity and technical skills in capturing moments through the lens.',
    backgroundImage: '/images/photography.jpg',
  },
  {
    name: 'Design',
    head: 'Mohammed Abbas N',
    memberCount: 7,
    description: 'The Design Wing in our club fosters creativity and innovation, empowering members to craft visually stunning graphics.',
    backgroundImage: '/images/design.jpg',
  },
  {
    name: 'Event Management',
    head: 'Gokul T',
    memberCount: 26,
    description: 'The Event Management wing oversees planning and organizing club events, ensuring smooth execution of activities.',
    backgroundImage: '/images/event.jpeg',
  },
  {
    name: 'Technical',
    head: 'Kishor G',
    memberCount: 15,
    description: 'The Technical Wing of the club focuses on enhancing members\' skills through workshops, coding sessions, and projects.',
    backgroundImage: '/images/tech.jpg',
  },
  // Add more wings here as needed
];

const ClubWings = () => {
  return (
    <div className="wings-detail">
      <div className="club-wings">
        <div className="wing-head">Club Wings</div>
        <div className="card-grid">
          {wingsData.map((wing, index) => (
            <Card 
              key={index}
              frontContent={<div><h2>{wing.name}</h2></div>}
              backContent={
                <div className="info-card">
                  <h3>{wing.name}</h3>
                  <p className="headname">{wing.head}</p>
                  <div className="member-info">
                    <span className="member-icon">👤</span> 
                    <span className="member-count">{wing.memberCount}</span>
                  </div>
                  <p className="card-back-description">{wing.description}</p>
                </div>
              }
              backgroundImage={wing.backgroundImage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wingdet;
