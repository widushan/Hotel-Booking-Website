import dns from "dns";
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log("Attempting to connect to MongoDB...");

        // Fix Node.js on Windows falling back to 127.0.0.1 DNS for mongodb+srv lookups
        if (dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")) {
            dns.setServers(["8.8.8.8", "1.1.1.1"]);
        }

        // Set mongoose options to prevent timeout issues
        mongoose.set('bufferCommands', false);

        const options = {
            dbName: 'Hotel-Book',
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
            maxPoolSize: 10, // Maintain up to 10 socket connections
        };

        mongoose.connection.on('connected', () => {
            console.log('✅ Connected to MongoDB successfully');
        });

        mongoose.connection.on('error', (err) => {
            console.error('❌ MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('⚠️ MongoDB disconnected');
        });

        await mongoose.connect(process.env.MONGODB_URI, options);

    } catch (error) {
        console.error('❌ Failed to connect to MongoDB:', error.message);
        process.exit(1); // Exit if database connection fails
    }
};

export default connectDB;