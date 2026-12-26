require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const Food = require("../models/Food");

const foods = [
  { name: "Chicken Biryani", description: "Hyderabadi Dum Biryani", price: 180, category: "Main Course", rating: 5, image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=800" },
  { name: "Pizza", description: "Cheese Burst Pizza", price: 250, category: "Pizza", rating: 5, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800" },
  { name: "Burger", description: "Double Chicken Burger", price: 150, category: "Burger", rating: 5, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { name: "Noodles", description: "Veg Hakka Noodles", price: 120, category: "Main Course", rating: 5, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800" },
];

const seed = async () => {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured.");
  await mongoose.connect(process.env.MONGO_URI);
  await Food.deleteMany({});
  await Food.insertMany(foods);
  console.log(`Seeded ${foods.length} menu items.`);
  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
