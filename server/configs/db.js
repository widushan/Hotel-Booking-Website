import dns from "dns";
import mongoose from "mongoose";

let cachedPromise = null;
let listenersAttached = false;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (cachedPromise) {
        return cachedPromise;
    }

    if (!process.env.MONGODB_URI) {
        throw new Error("Missing MONGODB_URI environment variable");
    }

    try {
        console.log("Attempting to connect to MongoDB...");

        // Fix Node.js on Windows falling back to 127.0.0.1 DNS for mongodb+srv lookups
        if (dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")) {
            dns.setServers(["8.8.8.8", "1.1.1.1"]);
        }

        const options = {
            dbName: 'Hotel-Book',
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
            maxPoolSize: 10, // Maintain up to 10 socket connections
        };

        if (!listenersAttached) {
            listenersAttached = true;
            mongoose.connection.on('connected', () => {
                console.log('✅ Connected to MongoDB successfully');
            });

            mongoose.connection.on('error', (err) => {
                console.error('❌ MongoDB connection error:', err);
            });

            mongoose.connection.on('disconnected', () => {
                console.log('⚠️ MongoDB disconnected');
            });
        }

        cachedPromise = mongoose.connect(process.env.MONGODB_URI, options);
        await cachedPromise;
        return mongoose.connection;

    } catch (error) {
        cachedPromise = null;
        console.error('❌ Failed to connect to MongoDB:', error.message);
        if (!process.env.VERCEL) {
            process.exit(1); // Exit locally if database connection fails
        }
        throw error;
    }
};

export default connectDB;