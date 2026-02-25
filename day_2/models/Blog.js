const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    
  Blog_name: {
    type: String,
    required: true
  },
  Author: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserNew",
    required: true
  },
  
},{ timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);

