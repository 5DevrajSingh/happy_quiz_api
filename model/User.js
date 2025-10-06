const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  age: { type: Number, required: true },

  user_image: { type: String }, // URL or file path
  address: { type: String },
  city: { type: String },
  pin_code: { type: String },
  user_education: { type: String },
  UPI_id: { type: String },
  gender: { type: String },
  father_name: { type: String },
  alternate_number: { type: String },
});

module.exports = mongoose.model("User", userSchema);
