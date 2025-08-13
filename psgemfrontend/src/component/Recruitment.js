import React, { useEffect, useState } from 'react';
import './Recruitment.css';

const Cards = ({ image, link }) => {
    return (
        <div className="cards">
            <img src={image} alt={"loading..."} className="card-image" />
            <a href={link} className="apply-button">Apply Now</a>
        </div>
    );
};

const RecruitmentPage = () => {
    const [jobListings, setJobListings] = useState([]); // State to hold job listings
    const [loading, setLoading] = useState(true); // State for loading indicator
    const [error, setError] = useState(null); // State for error handling

    useEffect(() => {
        const fetchJobListings = async () => {
            try {
                const response = await fetch('http://localhost:5000/recruitments'); // Update with your API endpoint
                if (!response.ok) {
                    throw new Error('Failed to fetch job listings');
                }
                const data = await response.json();
                setJobListings(data); // Set job listings in state
            } catch (err) {
                setError(err.message); // Set error message
            } finally {
                setLoading(false); // Stop loading
            }
        };

        fetchJobListings(); // Call the fetch function
    }, []); // Empty dependency array means this runs once when component mounts

    if (loading) {
        return <p>Loading job listings...</p>; // Loading state
    }

    if (error) {
        return <p>Error: {error}</p>; // Error handling
    }

    return (
        <div className="main">
            <h2 style={{ textAlign: 'center', margin: '20px 0' }}>Job Listings</h2>
            <div className="job-listings">
                {jobListings.map((job, index) => (
                    <Cards key={index} image={job.poster} link={job.link} /> // Use poster and link from backend
                ))}
            </div>
        </div>
    );
};

export default RecruitmentPage;
