const express = require('express');
const router = express.Router();
const User = require("../models/UserSchema");
const Event = require("../models/eventschema");
const Guest = require("../models/Guestschema");
const Workshop = require("../models/Workschema");
const Club = require("../models/Clubschema");
const Fac= require("../models/Facultyschema");
const Recruit= require("../models/Recruitmentschema");
const Clubuser= require("../models/Clubreg")
const Labs = require('../models/Lab');  
const carosel = require("../models/carosel");
const Gal = require("../models/Gallery");
// Register route
router.post('/register', async (req, res) => {
  const { email, password, department, id, Name } = req.body;
  try {
    // Check if user with the same ID already exists
    const existingUser = await User.findOne({ id });
    if (existingUser) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // Create a new user
    const newUser = new User({ Name, email, password, id, department });
    await newUser.save();

    // Respond with success message and user information
    res.status(201).json({
      msg: 'User registered successfully',
      user: { id: newUser.id, Name: newUser.Name, email: newUser.email, department: newUser.department }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    // Find user by id
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'User does not exist' });

    // Check password (assuming plain-text comparison)
    if (user.password !== password) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Successful login response
    res.json({ msg: 'Login successful', user: { id: user.id, Name: user.Name } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all events
router.get('/events', async (req, res) => {
  try {
    const events = await Event.find({ approved: "true" });
    res.status(200).json(events); // Respond with the list of events
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.get('/guestlectures', async (req, res) => {
  try {
    const guestLectures = await Guest.find({ approved: "true" });
    res.status(200).json(guestLectures);
  } catch (error) {
    console.error('Error fetching guest lectures:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get('/workshops', async (req, res) => {
  try {
    const workshops = await Workshop.find({ approved: "true" });
    res.status(200).json(workshops);
  } catch (error) {
    console.error('Error fetching workshops:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.get('/recruitments', async (req, res) => {
  try {
    const recruitments = await Recruit.find();
    console.log(recruitments);
    res.status(200).json(recruitments);
  } catch (error) {
    console.error('Error fetching workshops:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/clubs', async (req, res) => {
  const { name } = req.body;
  try {
    const club = await Club.findOne({ name });
    if (!club) return res.status(404).json({ msg: 'Club does not exist' });

    res.json({ msg: 'Club found', club });
  } catch (error) {
    console.error('Error fetching club:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/facultyregister', async (req, res) => {
  const { email, password, department, phno, name } = req.body;

  try {
    // Check if a user with the same email already exists
    const existingUser = await Fac.findOne({ Email: email });
    if (existingUser) {
      return res.status(400).json({ msg: 'Email exists' });
    }

    // Create a new user
    const newUser = new Fac({ name, Email: email, password, phno, department });
    await newUser.save();

    // Respond with success message and user information
    res.status(201).json({
      msg: 'User registered successfully',
      user: { phno: newUser.phno, name: newUser.name, email: newUser.Email, department: newUser.department }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.post('/facultylogin', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await Fac.findOne({ Email: email });
    if (!user) {
      return res.status(400).json({ msg: 'User does not exist' });
    }

    // Check password (plain-text)
    if (user.password !== password) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Store clubName and user info in the response
    res.status(200).json({
      msg: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        clubName: user.department,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.post('/clubregister', async (req, res) => {
  const { Email, password, name } = req.body;

  try {
    // Check if a user with the same email already exists
    const existingUser = await Clubuser.findOne({ Email });
    if (existingUser) {
      return res.status(400).json({ msg: 'Email already exists' });
    }

    // Create new user
    const newUser = new Clubuser({ name, Email, password });
    await newUser.save();

    res.status(201).json({
      msg: 'User registered successfully',
      user: { name: newUser.name, Email: newUser.Email }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
// Login route

router.post('/clublogin', async (req, res) => {
  const { Email, password } = req.body;

  try {
    // Find user by email
    const user = await Clubuser.findOne({ Email });
    if (!user) return res.status(400).json({ msg: 'User does not exist' });

    // Check if the password matches
    if (user.password !== password) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Successful login response
    res.json({ msg: 'Login successful', user: { id: user.Email, name: user.name } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


router.post('/addevents', async (req, res) => {
  const { Eventname, Club, description, profileImg, prize, location, date, register } = req.body;

  try {
    const newEvent = new Event({
      Eventname,
      Club,
      description,
      profileImg,
      prize,
      location,
      date,
      register,
      approved: "false"  // Unapproved by default
    });

    await newEvent.save();
    res.status(201).json({ msg: 'Event submitted for approval' });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Fetch pending approval events for faculty
router.get('/events/pending-approval', async (req, res) => {
  try {
    const { email } = req.query;
    console.log(email)
    const labs= await Labs.find()
    // Find labs associated with the faculty member
    const facultyLabs = await Labs.find({ email });
    console.log(facultyLabs);
    // Check if any labs were found
    if (facultyLabs.length === 0) {
      return res.status(404).json({ msg: 'No labs found for this faculty member' });
    }

    // Extract lab locations from the found labs
    const labLocations = facultyLabs.map(lab => lab.lab);
    
    // Find pending events in the found lab locations
    const pendingEvents = await Event.find({
      approved: "false",
      location: { $in: labLocations },
    });

    // Check if any pending events were found
    if (pendingEvents.length === 0) {
      return res.status(404).json({ msg: 'No pending events for approval' });
    }

    // Return the list of pending events
    res.status(200).json(pendingEvents);
  } catch (error) {
    console.error('Error fetching pending events:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.patch('/events/:name/approve', async (req, res) => {
  try {
    const eventName = req.params.name;

    // Find and update the event's approval status
    const updatedEvent = await Event.findOneAndUpdate(
      { Eventname: eventName },
      { approved: true }, // Set to true for approval
      { new: true } // Return the updated event
    );

    // Check if the event was found and updated
    if (!updatedEvent) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Return success message and the updated event
    res.status(200).json({ msg: 'Event approved', event: updatedEvent });
  } catch (error) {
    console.error('Error approving event:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Reject an event by its name
router.patch('/events/:name/reject', async (req, res) => {
  try {
    const eventName = req.params.name;

    // Find and update the event's approval status
    const updatedEvent = await Event.findOneAndUpdate(
      { Eventname: eventName },
      { approved: false }, // Set to false for rejection
      { new: true } // Return the updated event
    );

    // Check if the event was found and updated
    if (!updatedEvent) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Return success message and the updated event
    res.status(200).json({ msg: 'Event rejected', event: updatedEvent });
  } catch (error) {
    console.error('Error rejecting event:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});



router.get('/guestlectures/pending-approval', async (req, res) => {
  try {
    const { email } = req.query; // Get faculty email from query parameters
    // Find the lab(s) in charge by faculty email
    console.log(email) 
    const facultyLabs = await Labs.find({ email: email });
    console.log(facultyLabs)
    if (facultyLabs.length === 0) {
      return res.status(404).json({ msg: 'No labs found for this faculty member' });
    }

    // Extract lab locations
    const labLocations = facultyLabs.map(lab => lab.lab); // Assuming `lab` field contains location

    // Fetch events that are pending approval and match the faculty's lab locations
    const pendingEvents = await Guest.find({
      approved: "false", // Fetch unapproved events
      location: { $in: labLocations }, // Match the locations of labs
    });

    if (pendingEvents.length === 0) {
      return res.status(404).json({ msg: 'No pending guest lectures for approval' });
    }

    // Respond with the pending events
    res.status(200).json(pendingEvents);
  } catch (error) {
    console.error('Error fetching pending guest lectures:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
// Approve an event
router.patch('/guestlectures/:name/approve', async (req, res) => {
  try {
    const eventName = req.params.name;
    console.log(eventName);
    // Approve the event by updating the document
    const updatedEvent = await Guest.findOneAndUpdate(
      { Eventname: eventName },  
      { approved: "true" },
      { new: true }              
    );

    if (!updatedEvent) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    res.status(200).json({ msg: 'Guest lecture approved', event: updatedEvent });
  } catch (error) {
    console.error('Error approving guest lecture:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get('/workshop/pending-approval', async (req, res) => {
  try {
    const { email } = req.query; // Get faculty email from query parameters
    // Find the lab(s) in charge by faculty email
    console.log(email) 
    const facultyLabs = await Labs.find({ email: email });
    console.log(facultyLabs)
    if (facultyLabs.length === 0) {
      return res.status(404).json({ msg: 'No labs found for this faculty member' });
    }

    // Extract lab locations
    const labLocations = facultyLabs.map(lab => lab.lab); // Assuming `lab` field contains location

    // Fetch events that are pending approval and match the faculty's lab locations
    const pendingEvents = await Workshop.find({
      approved: "false", // Fetch unapproved events
      location: { $in: labLocations }, // Match the locations of labs
    });

    if (pendingEvents.length === 0) {
      return res.status(404).json({ msg: 'No pending guest lectures for approval' });
    }

    // Respond with the pending events
    res.status(200).json(pendingEvents);
  } catch (error) {
    console.error('Error fetching pending guest lectures:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
// Approve an event
router.patch('/workshop/:name/approve', async (req, res) => {
  try {
    const eventName = req.params.name;
    console.log(eventName);
    // Approve the event by updating the document
    const updatedEvent = await Workshop.findOneAndUpdate(
      { Workshopname: eventName },  
      { approved: "true" },
      { new: true }              
    );

    if (!updatedEvent) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    res.status(200).json({ msg: 'Guest lecture approved', event: updatedEvent });
  } catch (error) {
    console.error('Error approving guest lecture:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});
router.post('/clubdetails', async (req, res) => {
  try {
    const {
      name: clubName,
      description,
      backgroundImg,
      profileImg,
      Secretary,
      JointSecretary,
      members,
      wing,
      wingcount,
      gallery
    } = req.body;

    // Check if the number of wings matches wingcount
    if (wing.length !== wingcount) {
      return res.status(400).json({ error: "The number of wings does not match the wingcount." });
    }

    // Attempt to create a new Club document
    const newClub = new Club({
      name: clubName,
      description,
      backgroundImg,
      profileImg,
      Secretary,
      JointSecretary,
      members,
      wing,
      wingcount,
      gallery
    });

    await newClub.save();
    res.status(201).json({ message: "Club created successfully", club: newClub });
  } catch (error) {
    console.error("Error creating club:", error); // Log the full error object
    res.status(500).json({ error: "An error occurred while creating the club", details: error.message });
  }
});




router.put('/clubdetailsupdate/:name', async (req, res) => {
  try {
    const clubName = req.params.name;
    const {
      description,
      backgroundImg,
      profileImg,
      Secretary,
      JointSecretary,
      members,
      eventsHosted,
      wing,
      wingcount,
      gallery
    } = req.body;

    // Log the incoming request body
    console.log("Request Body:", req.body);

    // Prepare the fields to update
    const updateData = {
      description,
      backgroundImg,
      profileImg,
      Secretary,
      JointSecretary,
      members,
      eventsHosted,
      wing,
      wingcount,
      gallery
    };

    // Find and update the club by name without validation
    const updatedClub = await Club.findOneAndUpdate(
      { name: clubName },
      updateData,
      { new: true } // Omit runValidators to ignore validation
    );

    if (!updatedClub) {
      return res.status(404).json({ error: "Club not found" });
    }

    res.status(200).json({ message: "Club updated successfully", club: updatedClub });
  } catch (error) {
    res.status(500).json({ error: "An error occurred while updating the club", details: error.message });
  }
});

// Example route to fetch all carousels (if needed)
router.get('/carosel', async (req, res) => {
  try {
      const carousels = await carosel.find(); // Fetch all carosel data
      res.json(carousels);
  } catch (error) {
      console.error('Error fetching carousels:', error);
      res.status(500).json({ msg: 'Server error' });
  }
});
router.get('/galleryhome', async (req, res) => {
  try {
      const carousels = await Gal.find(); // Fetch all carosel data
      res.json(carousels);
  } catch (error) {
      console.error('Error fetching carousels:', error);
      res.status(500).json({ msg: 'Server error' });
  }
});
router.get('/clublist', async (req, res) => {
  try {
    // Fetch club names and profile images
    const clubs = await Club.find({}, 'name profileImg'); // Only select name and profileImg
    res.json(clubs);
  } catch (error) {
    console.error('Error fetching clubs:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/clubdet', async (req, res) => {
  const { name } = req.query; // Extract the club name from the query parameters

  try {
    // Fetch the club details from the database
    const clubDetails = await Club.findOne({ name });
    if (!clubDetails) {
      return res.status(404).json({ message: 'Club not found' }); // Handle case where club is not found
    }
    res.json(clubDetails); // Send the club details as a JSON response
  } catch (error) {
    console.error('Error fetching club details:', error);
    res.status(500).json({ message: 'Server error' }); // Handle server error
  }
});


// Get all events
router.get('/clubdashevents', async (req, res) => {
  try {
    const events = await Event.find({ approved: "true" });
    res.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all guest lectures
router.get('/clubdashguestlectures', async (req, res) => {
  try {
    const guestLectures = await Guest.find({ approved: "true" });
    res.json(guestLectures);
  } catch (error) {
    console.error('Error fetching guest lectures:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all workshops
router.get('/clubdashworkshops', async (req, res) => {
  try {
    const workshops = await Workshop.find({ approved: "true" });
    res.json(workshops);
  } catch (error) {
    console.error('Error fetching workshops:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
