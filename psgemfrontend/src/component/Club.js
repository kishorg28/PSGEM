import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ClubCard = ({ id, name, image }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Navigate to Wingdet page, passing the club name as state
    navigate(`/student/clubs/${id}/details`, { state: { clubName: name } }); // Pass only the club name
  };

  const cardStyle = {
    backgroundImage: `url(${image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '200px',
    height: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '10px',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '18px',
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
  };

  return (
    <div onClick={handleClick} style={cardStyle}>
      {name}
    </div>
  );
};

const Club = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const response = await fetch('http://localhost:5000/clublist'); // Fetch club list
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setClubs(data); // Set clubs to the state
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClubs();
  }, []);

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
    justifyItems: 'center',
    padding: '10px',
  };

  const hstyle = {
    textAlign: 'center',
    padding: '15px',
  };

  if (loading) return <h2 style={hstyle}>Loading...</h2>;
  if (error) return <h2 style={hstyle}>Error: {error}</h2>;

  return (
    <div>
      <h2 style={hstyle}>Clubs and Associations</h2>
      <div style={containerStyle}>
        {clubs.map((club) => (
          <ClubCard key={club._id} name={club.name} image={club.profileImg} /> // Map club details
        ))}
      </div>
    </div>
  );
};

export default Club;
