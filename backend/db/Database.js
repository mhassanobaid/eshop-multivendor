const mongoose = require("mongoose");

// One shared connection, reused across requests.
let connectionPromise = null;

const connectDatabase = () => {
  // Already connected: reuse it.
  if (mongoose.connection.readyState === 1) {
    return Promise.resolve(mongoose.connection);
  }

  // Not connected yet: start one connection (and share it with other requests).
  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.DB_URL, {
        serverSelectionTimeoutMS: 10000, // fail after 10s instead of hanging
      })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m.connection;
      })
      .catch((err) => {
        connectionPromise = null; // allow a fresh try on the next request
        throw err;
      });
  }

  return connectionPromise;
};

module.exports = connectDatabase;
