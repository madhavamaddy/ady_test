
const mongoose = require("mongoose");

const memorySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  key: String,
  value: String
});

module.exports = mongoose.model("Memory", memorySchema);
