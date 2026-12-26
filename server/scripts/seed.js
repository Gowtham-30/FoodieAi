require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const Food = require("../models/Food");
const foods = require("../data/indianFoods");

const seed = async () => {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured.");

  await mongoose.connect(process.env.MONGO_URI);
  const operations = foods.map((food) => ({
    updateOne: {
      filter: { name: food.name },
      update: { $set: food },
      upsert: true,
    },
  }));
  const result = await Food.bulkWrite(operations, { ordered: false });
  const total = await Food.countDocuments();

  console.log(`Indian menu seed complete: ${result.upsertedCount} inserted, ${result.modifiedCount} updated.`);
  console.log(`Total dishes available: ${total}. Existing menu items were preserved.`);
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error("Menu seed failed:", error.message);
  await mongoose.disconnect().catch(() => { });
  process.exit(1);
});
