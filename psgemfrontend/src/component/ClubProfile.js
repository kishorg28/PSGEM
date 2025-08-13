import React, { useState } from "react";
import "./ClubProfile.css"; // Updated CSS file for new styling

function ClubProfile() {
  const [wings, setWings] = useState([]);
  const [wingCount, setWingCount] = useState(1);
  const [clubDetails, setClubDetails] = useState({
    name: "",
    description: "",
    profileImg: "",
    backgroundImg: "",
    members: 0,
    gallery: [],
    Secretary: { name: "", contact: "", rollno: "", department: "", img: "" },
    JointSecretary: { name: "", contact: "", rollno: "", department: "", img: "" },
  });

  // Generate wings based on wingCount input
  const handleAddWings = () => {
    const newWings = Array.from({ length: wingCount }, () => ({
      name: "",
      head: "",
      members: 0,
      description: "",
      logo: "",
    }));
    setWings(newWings);
  };

  // Form submission to create new club
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/clubdetails`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clubDetails, wing: wings, wingcount: wingCount }),
      });

      const result = await response.json();
      if (response.ok) {
        alert("Club info added successfully!");
      } else {
        alert(result.error || "Error adding club");
      }
    } catch (error) {
      alert("Error adding club");
    }
  };

  // Form submission to update existing club
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/clubs/updateClub/${clubDetails.name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clubDetails, wing: wings, wingcount: wingCount }),
      });

      const result = await response.json();
      if (response.ok) {
        alert("Club updated successfully!");
      } else {
        alert(result.error || "Error updating club");
      }
    } catch (error) {
      alert("Error updating club");
    }
  };

  return (
    <div className="main-container">
      <div className="form-container">
        <h2>Club Profile</h2>

        {/* Club Details Section */}
        <div className="details-box">
          <h3>Club Details</h3>
          <label>Club Name:</label>
          <input
            type="text"
            placeholder="Enter club name"
            value={clubDetails.name}
            onChange={(e) => setClubDetails({ ...clubDetails, name: e.target.value })}
          />

          <label>Club Description:</label>
          <textarea
            placeholder="Type club description and agenda..."
            value={clubDetails.description}
            onChange={(e) => setClubDetails({ ...clubDetails, description: e.target.value })}
          />

          <label>Profile Image URL:</label>
          <input
            type="text"
            placeholder="Paste profile image URL"
            value={clubDetails.profileImg}
            onChange={(e) => setClubDetails({ ...clubDetails, profileImg: e.target.value })}
          />

          <label>Background Image URL:</label>
          <input
            type="text"
            placeholder="Paste background image URL"
            value={clubDetails.backgroundImg}
            onChange={(e) => setClubDetails({ ...clubDetails, backgroundImg: e.target.value })}
          />

          <label>Total Members:</label>
          <input
            type="number"
            placeholder="Enter number"
            value={clubDetails.members}
            onChange={(e) => setClubDetails({ ...clubDetails, members: Number(e.target.value) })}
          />

          <label>Gallery:</label>
          <input
            type="text"
            placeholder="Add image URL or link"
            value={clubDetails.gallery.join(", ")}
            onChange={(e) => setClubDetails({ ...clubDetails, gallery: e.target.value.split(", ") })}
          />
        </div>

        {/* Club Secretary Section */}
        <div className="details-box">
          <h3>Club Secretary</h3>
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter secretary name"
            value={clubDetails.Secretary.name}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                Secretary: { ...clubDetails.Secretary, name: e.target.value },
              })
            }
          />
          <label>Contact (Email):</label>
          <input
            type="email"
            placeholder="Enter email"
            value={clubDetails.Secretary.contact}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                Secretary: { ...clubDetails.Secretary, contact: e.target.value },
              })
            }
          />
          <label>Roll No:</label>
          <input
            type="text"
            placeholder="Enter roll number"
            value={clubDetails.Secretary.rollno}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                Secretary: { ...clubDetails.Secretary, rollno: e.target.value },
              })
            }
          />
          <label>Department:</label>
          <input
            type="text"
            placeholder="Enter department"
            value={clubDetails.Secretary.department}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                Secretary: { ...clubDetails.Secretary, department: e.target.value },
              })
            }
          />
          <label>Profile URL:</label>
          <input
            type="text"
            placeholder="Paste secretary profile URL"
            value={clubDetails.Secretary.img}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                Secretary: { ...clubDetails.Secretary, img: e.target.value },
              })
            }
          />
        </div>

        {/* Joint Secretary Section */}
        <div className="details-box">
          <h3>Joint Secretary</h3>
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter joint secretary name"
            value={clubDetails.JointSecretary.name}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                JointSecretary: { ...clubDetails.JointSecretary, name: e.target.value },
              })
            }
          />
          <label>Contact (Email):</label>
          <input
            type="email"
            placeholder="Enter email"
            value={clubDetails.JointSecretary.contact}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                JointSecretary: { ...clubDetails.JointSecretary, contact: e.target.value },
              })
            }
          />
          <label>Roll No:</label>
          <input
            type="text"
            placeholder="Enter roll number"
            value={clubDetails.JointSecretary.rollno}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                JointSecretary: { ...clubDetails.JointSecretary, rollno: e.target.value },
              })
            }
          />
          <label>Department:</label>
          <input
            type="text"
            placeholder="Enter department"
            value={clubDetails.JointSecretary.department}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                JointSecretary: { ...clubDetails.JointSecretary, department: e.target.value },
              })
            }
          />
          <label>Profile URL:</label>
          <input
            type="text"
            placeholder="Paste joint secretary profile URL"
            value={clubDetails.JointSecretary.img}
            onChange={(e) =>
              setClubDetails({
                ...clubDetails,
                JointSecretary: { ...clubDetails.JointSecretary, img: e.target.value },
              })
            }
          />
        </div>

        {/* Wing Details Section */}
        <div className="details-box">
          <h3>Wing Details</h3>
          <label>Number of Wings:</label>
          <input
            type="number"
            value={wingCount}
            onChange={(e) => setWingCount(Number(e.target.value))}
          />
          <button onClick={handleAddWings}>Generate Wings</button>
          {wings.map((wing, index) => (
            <div key={index} className="wing-section">
              <h4>Wing {index + 1}</h4>
              <label>Wing Name:</label>
              <input
                type="text"
                placeholder="Enter wing name"
                value={wing.name}
                onChange={(e) => {
                  const updatedWings = [...wings];
                  updatedWings[index].name = e.target.value;
                  setWings(updatedWings);
                }}
              />
              <label>Wing Head:</label>
              <input
                type="text"
                placeholder="Enter head of the wing"
                value={wing.head}
                onChange={(e) => {
                  const updatedWings = [...wings];
                  updatedWings[index].head = e.target.value;
                  setWings(updatedWings);
                }}
              />
              <label>No. of Members:</label>
              <input
                type="number"
                placeholder="Enter number of members"
                value={wing.members}
                onChange={(e) => {
                  const updatedWings = [...wings];
                  updatedWings[index].members = Number(e.target.value);
                  setWings(updatedWings);
                }}
              />
              <label>Description:</label>
              <textarea
                placeholder="Enter wing description"
                value={wing.description}
                onChange={(e) => {
                  const updatedWings = [...wings];
                  updatedWings[index].description = e.target.value;
                  setWings(updatedWings);
                }}
              />
              <label>Logo URL:</label>
              <input
                type="text"
                placeholder="Paste logo URL"
                value={wing.logo}
                onChange={(e) => {
                  const updatedWings = [...wings];
                  updatedWings[index].logo = e.target.value;
                  setWings(updatedWings);
                }}
              />
            </div>
          ))}
        </div>

        {/* Submit and Update Buttons */}
        <button onClick={handleSubmit} className="submit-btn">
          Submit Club Details
        </button>
        <button onClick={handleUpdate} className="update-btn">
          Update Club Details
        </button>
      </div>
    </div>
  );
}

export default ClubProfile;

