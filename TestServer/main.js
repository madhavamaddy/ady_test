// npm init
// npm i express
// npm i mongoose
// npm i nodemon

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port =5001;

app.use(express.json());

// {useNewUrlParser: true,useUnifiedTopology: true}

mongoose.connect('mongodb+srv://madhavan8940:codex@cluster0.msp4l.mongodb.net/?appName=Cluster0')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
