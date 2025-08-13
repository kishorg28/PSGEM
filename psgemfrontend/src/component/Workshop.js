import React, { useEffect, useState } from 'react';
import './Workshop.css'; 

const Workshop = ({ image, title, description, date, location, price }) => {
    return (
        <div className="workshop-card">
            <img src={image} alt={title} className="workshop-image" />
            <div className="workshop-details">
                <h3 className="workshop-title">{title}</h3>
                <p className="workshop-description">{description}</p>
                <div className="workshop-info">
                    <ul>
                        <li><img src='/images/date.png' alt="Date Icon" className="info-icon" /> {date}</li>
                        <li><img src='/images/location.png' alt="Location Icon" className="info-icon" /> {location}</li>
                        <li><img src='/images/prize.png' alt="Price Icon" className="info-icon"  /> {price}</li>
                    </ul>
                </div>
                <button className="register-btn">Register</button>
            </div>
        </div>
    );
};

const WorkshopList = () => {
    const [workshops, setWorkshops] = useState([]); // State to hold workshops
    const [loading, setLoading] = useState(true); // State for loading indicator
    const [error, setError] = useState(null); // State for error handling

    useEffect(() => {
        const fetchWorkshops = async () => {
            try {
                const response = await fetch('http://localhost:5000/workshops'); // Update with your API endpoint
                if (!response.ok) {
                    throw new Error('Failed to fetch workshops');
                }
                const data = await response.json();
                setWorkshops(data); // Set the workshops in state
            } catch (err) {
                setError(err.message); // Set the error message
            } finally {
                setLoading(false); // Stop loading
            }
        };

        fetchWorkshops(); // Call the fetch function
    }, []); // Empty dependency array means this runs once when component mounts

    if (loading) {
        return <p>Loading workshops...</p>; // Loading state
    }

    if (error) {
        return <p>Error: {error}</p>; // Error handling
    }

    return (
        <div className="workshop-card-container">
            <h2 style={{ textAlign: 'center', marginTop: "40px" }}>Workshops</h2>

            {workshops.map((workshop, index) => (
                <Workshop
                    key={index}
                    image={workshop.posterImg} // Use posterImg for the image
                    title={workshop.Workshopname} // Use Workshopname for the title
                    description={workshop.description}
                    date={new Date(workshop.date).toLocaleDateString()} // Format the date
                    location={workshop.location}
                    price={workshop.price || 'N/A'} // Use a default value if price is not available
                />
            ))}
        </div>
    );
};

export default WorkshopList;
