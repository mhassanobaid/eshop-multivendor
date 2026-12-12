// Local entry point.
// On Vercel, this file only exports the app; Vercel runs it as a function.
// On your computer (or any normal server), it starts a real server on a port.

// 1. Load config/.env BEFORE app.js, because app.js reads env variables when it loads.
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({
    path: "config/.env",
  });
}

const app = require("./app");
const connectDatabase = require("./db/Database");

// 2. Start a normal server: used locally only, not on Vercel.
const startLocalServer = async () => {
  try {
    await connectDatabase();

    const PORT = process.env.PORT || 8000;

    const server = app.listen(PORT, () => {
      console.log(`Backend server listening on port ${PORT}`);
    });

    // Handle unhandled promise rejections.
    process.on("unhandledRejection", (err) => {
      console.error("Unhandled Promise Rejection:", err);
      server.close(() => process.exit(1));
    });

    // Handle uncaught exceptions.
    process.on("uncaughtException", (err) => {
      console.error("Uncaught Exception:", err);
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error("Failed to start backend:", error);
    process.exit(1);
  }
};

// 3. Vercel sets VERCEL=1 on its servers, so this runs everywhere except Vercel.
if (!process.env.VERCEL) {
  startLocalServer();
}

// 4. Export the app so Vercel can use it.
module.exports = app;
