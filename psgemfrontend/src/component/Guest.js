import React, { useEffect, useState } from 'react';
import './Guest.css'; // Make sure to create or modify this CSS file as needed

const GuestLecture = ({ image, title, description, date, speaker, location }) => {
    return (
        <div className="guest-lecture-card">
            <img src={image} alt={title} className="guest-lecture-image" />
            <div className="guest-lecture-details">
                <h3 className="guest-lecture-title">{title}</h3>
                <p className="guest-lecture-description">{description}</p>
                <div className="guest-lecture-info">
                    <ul>
                        <li><img src='/images/date.png' alt="Date Icon" className="info-icon" /> {date}</li>
                        <li><img src='/images/speaker.png' alt="Speaker Icon" className="info-icon" style={{ height: '60px', width: '60px' }} /> {speaker}</li>
                        <li><img src='/images/location.png' alt="Location Icon" className="info-icon" /> {location}</li>
                    </ul>
                </div>
                <button className="register-btn">Register</button>
            </div>
        </div>
    );
};

const GuestLectureList = () => {
    const [lectures, setLectures] = useState([]); // State to hold guest lectures
    const [loading, setLoading] = useState(true); // State for loading indicator
    const [error, setError] = useState(null); // State for error handling

    useEffect(() => {
        const fetchLectures = async () => {
            try {
                const response = await fetch('http://localhost:5000/guestlectures'); // Update with your API endpoint
                if (!response.ok) {
                    throw new Error('Failed to fetch guest lectures');
                }
                const data = await response.json();
                setLectures(data); // Set the lectures in state
            } catch (err) {
                setError(err.message); // Set the error message
            } finally {
                setLoading(false); // Stop loading
            }
        };

        fetchLectures(); // Call the fetch function
    }, []); // Empty dependency array means this runs once when component mounts

    if (loading) {
        return <p>Loading guest lectures...</p>; // Loading state
    }

    if (error) {
        return <p>Error: {error}</p>; // Error handling
    }

    return (
        <div className="guest-lecture-card-container">
            <h2 style={{ textAlign: 'center', marginTop: "40px" }}>Guest Lectures</h2>
            {lectures.map((lecture, index) => (
                <GuestLecture
                    key={index}
                    image={lecture.profileImg || 'https://via.placeholder.com/150'} // Default image if none provided
                    title={lecture.Eventname} // Assuming the title field exists
                    description={lecture.description}
                    date={new Date(lecture.date).toLocaleDateString()} // Format the date
                    speaker={lecture.Speakers} // Assuming the speaker field exists
                    location={lecture.location}
                />
            ))}
        </div>
    );
};

export default GuestLectureList;
