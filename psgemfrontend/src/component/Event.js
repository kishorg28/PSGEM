import React, { useEffect, useState } from 'react';
import './Event.css'; 

const Event = ({ image, title, club_name, description, date, location, price }) => {
    return (
        <div className="event-card">
            <img src={image} alt={title} className="event-image" onError={(e) => { e.target.onerror = null; e.target.src="/path/to/placeholder/image.jpg"; }} />
            <div className="event-details">
                <h3 className="event-title">{title}</h3>
                <p className='event-club-name'>{club_name}</p>
                <p className="event-description">{description}</p> 
                <div className="event-info">
                    <ul>
                        <li>
                            <img src='/images/date.png' alt="Date Icon" className="info-icon" /> 
                            {date}
                            
                        </li>
                        <li>
                            <img src='/images/location.png' alt="Location Icon" className="info-icon" /> 
                            {location}
                        </li>
                        <li>
                            <img src='/images/prize.png' alt="Price Icon" className="info-icon" /> 
                            {price}
                        </li>
                    </ul>
                </div>
                <button className="register-btn">Register</button>
            </div>
        </div>
    );
};

const EventList = () => {
    const [events, setEvents] = useState([]); // State to hold events
    const [loading, setLoading] = useState(true); // State for loading indicator
    const [error, setError] = useState(null); // State for error handling

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('http://localhost:5000/events'); // Ensure this endpoint is correct
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`); // More detailed error
                }
                const data = await response.json();
                setEvents(data); // Set the events in state
            } catch (err) {
                setError(err.message); // Set the error message
            } finally {
                setLoading(false); // Stop loading
            }
        };

        fetchEvents(); // Call the fetch function
    }, []); // Empty dependency array means this runs once when component mounts

    if (loading) {
        return <p>Loading events...</p>; // Loading state
    }

    if (error) {
        return <p>Error: {error}</p>; // Error handling
    }

    return (
        <div className="event-card-container">
            <h2 style={{ textAlign: 'center', marginTop: "40px" }}>Events</h2>
            {events.length > 0 ? (
                events.map((event, index) => (
                    <Event
                        key={index}
                        image={event.profileImg}
                        title={event.Eventname}
                        club_name={event.Club}
                        description={event.description}
                        date={event.date}
                        location={event.location}
                        price={event.prize}
                    />
                ))
            ) : (
                <p>No events available</p> // Message when there are no events
            )}
        </div>
    );
};

export default EventList;
