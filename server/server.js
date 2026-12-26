import express from "express"
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from './controllers/clerkWebhooks.js'
import userRouter from './routes/userRoutes.js'
import hotelRouter from './routes/hotelRoutes.js'
import roomRouter from './routes/roomRoutes.js'
import connectCloudinary from "./configs/cloudinary.js";
import bookingRouter from "./routes/bookingRoutes.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";


// Check for required environment variables
const requiredEnvVars = ['MONGODB_URI', 'CLERK_SECRET_KEY'];
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);
if (missingEnvVars.length > 0) {
    console.error(`❌ Missing required environment variables: ${missingEnvVars.join(', ')}`);
    if (!process.env.VERCEL) {
        process.exit(1);
    }
} else {
    console.log("✅ Environment variables loaded successfully");
}

// Connect to Cloudinary
connectCloudinary();

const app = express()

// Enable CORS for local dev and deployed frontend
const normalizeOrigin = (url) => (url ? url.trim().replace(/\/+$/, '') : '');
const allowedOrigins = new Set(
    [
        'http://localhost:5173',
        'https://quickstay-virid.vercel.app',
        process.env.CLIENT_URL,
    ]
        .map(normalizeOrigin)
        .filter(Boolean)
);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(normalizeOrigin(origin))) {
            callback(null, true);
        } else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    credentials: true
}));

// Health check route (available before auth/DB middleware)
app.get('/', (req, res) => {
    res.json({
        message: "API is working",
        timestamp: new Date().toISOString(),
        ...(missingEnvVars.length > 0 ? { missingEnvVars } : {}),
    });
});

// Ensure MongoDB connection is ready for all API requests (serverless-safe)
app.use('/api', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

// API to listen to Stripe Webhooks
app.post('/api/stripe', express.raw({type: 'application/json'}), stripeWebhooks);

// Middleware for parsing JSON (except for webhooks)
app.use((req, res, next) => {
    if (req.originalUrl === '/api/bookings/stripe-webhook') {
        next();
    } else {
        express.json()(req, res, next);
    }
});

// Clerk middleware with error handling
if (process.env.CLERK_SECRET_KEY) {
    try {
        app.use(clerkMiddleware());
        console.log("✅ Clerk middleware configured successfully");
    } catch (error) {
        console.error("❌ Failed to configure Clerk middleware:", error);
        if (!process.env.VERCEL) {
            process.exit(1);
        }
    }
}

app.use('/api/clerk', clerkWebhooks)
app.use('/api/user', userRouter)
app.use('/api/hotels', hotelRouter)
app.use('/api/rooms', roomRouter)
app.use('/api/bookings', bookingRouter)

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('❌ Server error:', error);
    res.status(500).json({ 
        success: false, 
        message: error.message || 'Internal server error',
    });
});

const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
    connectDB().then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`📡 API available at http://localhost:${PORT}`);
        });
    });
}

export default app;
