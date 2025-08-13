import React, { useEffect, useState } from 'react';
import './Clubadmin.css';

const ClubEventCard = ({ image, title, date, location, cost }) => (
  <div className="club-event-card">
    <img src={image} alt={title} className="club-event-image" />
    <div className="club-event-details">
      <h3>{title}</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="club-event-info">
        <span className="club-event-date">
          <i className="fa fa-calendar"></i> {date}
        </span>
        <span className="club-event-location">
          <i className="fa fa-map-marker"></i> {location}
        </span>
        {cost && (
          <span className="club-event-cost">
            <i className="fa fa-money"></i> {cost}
          </span>
        )}
      </div>
    </div>
  </div>
);

const ClubGuestLectureCard = ({ image, title, date, location, speaker }) => (
  <div className="club-event-card club-guest-lecture-card">
    <img src={image} alt={title} className="club-event-image" />
    <div className="club-event-details">
      <h3>{title}</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="club-event-info">
        <span className="club-event-date">
          <i className="fa fa-calendar"></i> {date}
        </span>
        <span className="club-event-location">
          <i className="fa fa-map-marker"></i> {location}
        </span>
        <span className="club-event-speaker">
          <i className="fa fa-user"></i> {speaker}
        </span>
      </div>
    </div>
  </div>
);

const ClubWorkshopCard = ({ image, title, date, location }) => (
  <div className="club-event-card club-workshop-card">
    <img src={image} alt={title} className="club-event-image" />
    <div className="club-event-details">
      <h3>{title}</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="club-event-info">
        <span className="club-event-date">
          <i className="fa fa-calendar"></i> {date}
        </span>
        <span className="club-event-location">
          <i className="fa fa-map-marker"></i> {location}
        </span>
      </div>
    </div>
  </div>
);

const Clubadmin = () => {
  const [events, setEvents] = useState([]);
  const [guestLectures, setGuestLectures] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsResponse = await fetch('http://localhost:5000/clubdashevents');
        const guestLecturesResponse = await fetch('http://localhost:5000/clubdashguestlectures');
        const workshopsResponse = await fetch('http://localhost:5000/clubdashworkshops');
        
        const eventsData = await eventsResponse.json();
        const guestLecturesData = await guestLecturesResponse.json();
        const workshopsData = await workshopsResponse.json();
        
        setEvents(eventsData);
        setGuestLectures(guestLecturesData);
        setWorkshops(workshopsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="clubadmin">
      <section className="club-events-section" id="events">
        <h2>Events</h2>
        {events.map(event => (
          <ClubEventCard
            key={event._id}
            image={event.profileImg || 'https://via.placeholder.com/300x200'}
            title={event.Eventname}
            date={new Date(event.date).toLocaleDateString()}
            location={event.location}
            cost={event.prize ? `Rs. ${event.prize}` : null}
          />
        ))}
      </section>
      
      <section className="club-guest-lecture-section" id="guest-lectures">
        <h2>Guest Lecture</h2>
        {guestLectures.map(guest => (
          <ClubGuestLectureCard
            key={guest._id}
            image={guest.profileImg || 'https://via.placeholder.com/300x200'}
            title={guest.Eventname}
            date={new Date(guest.date).toLocaleDateString()}
            location={guest.location}
            speaker={guest.Speakers.join(', ')}
          />
        ))}
      </section>
      
      <section className="club-workshop-section" id="workshops">
        <h2>Workshop</h2>
        {workshops.map(workshop => (
          <ClubWorkshopCard
            key={workshop._id}
            image={workshop.posterImg || 'https://via.placeholder.com/300x200'}
            title={workshop.Workshopname}
            date={new Date(workshop.date).toLocaleDateString()}
            location={workshop.location}
          />
        ))}
      </section>
    </div>
  );
};

export default Clubadmin;
