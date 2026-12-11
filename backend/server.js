// Load local environment variables before importing app/database modules.
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({
    path: "config/.env",
  });
}

const app = require("./app");
const connectDatabase = require("./db/Database");
const cloudinary = require("cloudinary");

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Start application only after database connection succeeds.
const startServer = async () => {
  try {
    await connectDatabase();

    const PORT = process.env.PORT || 8000;

    const server = app.listen(PORT, () => {
      console.log(`Backend server listening on port ${PORT}`);
    });

    // Handle unhandled promise rejections.
    process.on("unhandledRejection", (err) => {
      console.error("Unhandled Promise Rejection:", err);

      server.close(() => {
        process.exit(1);
      });
    });

    // Handle uncaught exceptions.
    process.on("uncaughtException", (err) => {
      console.error("Uncaught Exception:", err);

      server.close(() => {
        process.exit(1);
      });
    });
  } catch (error) {
    console.error("Failed to start backend:", error);
    process.exit(1);
  }
};

startServer();
