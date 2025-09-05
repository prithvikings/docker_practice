// src/database/db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // ensure env variables are loaded before connecting

const mongodb_uri = process.env.MONGODB_URI;

const dbconnect = async () => {
    await mongoose.connect(mongodb_uri);
}

export default dbconnect;
