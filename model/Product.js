const mongoose = require("mongoose");

// Review Schema
const reviewSchema = new mongoose.Schema({
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
  date: { type: Date, default: Date.now },
  reviewerName: { type: String, required: true },
  reviewerEmail: { type: String, required: true },
});

// Dimensions Schema
const dimensionsSchema = new mongoose.Schema({
  width: Number,
  height: Number,
  depth: Number,
});

// Product Schema
const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    price: { type: Number },
    discountPercentage: { type: Number },
    rating: { type: Number },
    tags: [String],
    brand: { type: String },
    weight: { type: Number },
    dimensions: dimensionsSchema,
    warrantyInformation: { type: String },
    shippingInformation: { type: String },
    availabilityStatus: { type: String },
    reviews: [reviewSchema],
    returnPolicy: { type: String },
    images: [String],
    thumbnail: { type: String },
  },
  { timestamps: true } // createdAt & updatedAt automatically add ho jayenge
);

module.exports = mongoose.model("Product", productSchema);
