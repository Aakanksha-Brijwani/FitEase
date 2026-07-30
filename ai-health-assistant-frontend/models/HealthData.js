const mongoose = require("mongoose");

const healthDataSchema = new mongoose.Schema({
  userId: String,
  height: Number,
  weight: Number,
  age: Number,
  bmi: Number,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("HealthData", healthDataSchema);
