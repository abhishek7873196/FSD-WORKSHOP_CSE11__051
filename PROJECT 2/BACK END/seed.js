import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

await mongoose.connect(process.env.MONGO_URI);

const email = "admin@hrms.com";
if (await User.findOne({ email })) {
  console.log("Admin already exists");
} else {
  await User.create({ name: "Admin", email, password: "admin123", role: "admin" });
  console.log("Admin created: admin@hrms.com / admin123");
}

await mongoose.disconnect();