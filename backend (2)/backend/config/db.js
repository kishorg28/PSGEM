const mongoose = require('mongoose');
const db='mongodb+srv://22n218:22n218@cluster0.afi8c.mongodb.net/PSGem'
mongoose.connect(db)
.then(() => console.log('Connected to MongoDB...'))
.catch((err)=> console.log(err))
