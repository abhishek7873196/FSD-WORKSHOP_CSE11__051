import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

const run = async () => {
  if (!process.env.MONGO_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error("Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD in your .env file");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
  const existing = await User.findOne({ email });

  if (existing) {
    console.log("Admin account already exists");
  } else {
    await User.create({
      name: process.env.ADMIN_NAME || "HRMS Admin",
      email,
      password: process.env.ADMIN_PASSWORD,
      role: "admin"
    });
    console.log("Admin account created");
  }

  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect();
  process.exit(1);
});
