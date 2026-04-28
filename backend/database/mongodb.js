import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";

if(!DB_URI) {
    throw new Error('Please define the MONGODB_URI enviroment variable inside .env.<development/porduction>.local');
}

const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log(`Nigga ${NODE_ENV}`);
    } catch (error) {
        console.log('Error connecting to datanase: ', error);
        process.exit(1);
    }
}

export default connectDB;