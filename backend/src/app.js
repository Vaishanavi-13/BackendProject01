import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import apiError from "./utils/apiError.js";

const app = express();
app.set('trust proxy', 1);

const configuredOrigins = (process.env.ORIGIN_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowAnyOrigin = configuredOrigins.includes('*');

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'https://streamly-6w93.vercel.app',
  'https://streamly-psi-one.vercel.app',
  ...configuredOrigins.filter((origin) => origin !== '*'),
];

const isLocalDevOrigin = (origin) =>
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowAnyOrigin || allowedOrigins.includes(origin) || isLocalDevOrigin(origin)) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({extended: true, limit: '10mb'}));
app.use(express.static('public'));


app.use(cookieParser());//take a cookie from request header and parse it and add it to 
// req.cookies object so that we can access it in our request handlers



import userRoutes from "./routes/user.routes.js";
import videoRoutes from "./routes/video.routes.js";
import playlistRoutes from "./routes/playlist.route.js";
import commentRoutes from "./routes/comment.route.js";
import tweetRoutes from "./routes/tweet.route.js";
import subscriptionRoutes from "./routes/subscription.route.js";
import likeRoutes from "./routes/like.route.js";

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/videos", videoRoutes);
app.use("/api/v1/playlists", playlistRoutes);
app.use("/api/v1/comments", commentRoutes);
app.use("/api/v1/tweets", tweetRoutes);
app.use("/api/v1/subscriptions", subscriptionRoutes);
app.use("/api/v1/likes", likeRoutes);

// 404 handler for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ statuscode: 404, data: null, message: "Route not found", errors: [], success: false });
});

// Global error handler - formats `apiError` and other errors
app.use((err, req, res, next) => {
  if (err instanceof apiError) {
    return res.status(err.statuscode || 500).json({
      statuscode: err.statuscode || 500,
      data: err.data || null,
      message: err.message || "Something went wrong",
      errors: err.errors || [],
      success: err.success === undefined ? false : err.success,
    });
  }

  console.error(err);
  res.status(500).json({ statuscode: 500, data: null, message: "Internal Server Error", errors: [], success: false });
});

export default app;