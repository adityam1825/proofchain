const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/proofchain.db", (err) => {
  if (err) {
    console.error("Database error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {

  // Donation table
  db.run(`
  CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    donationId TEXT,
    amount INTEGER,
    ngo TEXT,
    category TEXT,
    timestamp TEXT
  )
  `);

  // Campaign table
  db.run(`
  CREATE TABLE IF NOT EXISTS campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    goal INTEGER,
    raised INTEGER DEFAULT 0,
    ngo TEXT
  )
  `);

});

module.exports = db;