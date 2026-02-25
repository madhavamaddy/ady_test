const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const blgRoutes = require("./routes/blogViews")
const authRoutes = require('./routes/authRoutes')
const chatRoute = require('./routes/chatRoutes')
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/blogs",blgRoutes)
app.use("/auth", authRoutes);
// app.use("/blogs", blgRoutes);
app.use('/chat',chatRoute)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
