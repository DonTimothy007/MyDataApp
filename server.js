const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

// 1. Middleware
app.use(cors()); 
app.use(express.json()); 

// Add this to your server.js
app.get("/", (req, res) => {
  res.send("🚀 Server is running! Use the HTML form to send data.");
});

// 2. Database Connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Demographics_db", 
  password: "admin", 
  port: 5432,
});

// 3. The Saving Route (Updated for 3 Tables)
app.post("/save", async (req, res) => {
  // Destructure all fields from the frontend request
  const { 
    name, age, sex, 
    email, phone, house_number, state,
    primary_school, secondary_school, tertiary_school 
  } = req.body;

  console.log("📥 Received full profile for:", name);

  // We use a "Client" for Transactions to ensure all tables save together
  const client = await pool.connect();

  try {
    await client.query('BEGIN'); // Start transaction

    // STEP 1: Insert into 'bio' and get the new ID
    const bioQuery = "INSERT INTO bio (name, age, sex) VALUES ($1, $2, $3) RETURNING id";
    const bioRes = await client.query(bioQuery, [name, age, sex]);
    const bioId = bioRes.rows[0].id;

    // STEP 2: Insert into 'address' using the bioId
    const addressQuery = `
      INSERT INTO address (email, phone, house_number, state, bio_id) 
      VALUES ($1, $2, $3, $4, $5)`;
    await client.query(addressQuery, [email, phone, house_number, state, bioId]);

    // STEP 3: Insert into 'qualification' using the bioId
    const qualificationQuery = `
      INSERT INTO qualification (primary_school, secondary_school, tertiary_school, bio_id) 
      VALUES ($1, $2, $3, $4)`;
    await client.query(qualificationQuery, [primary_school, secondary_school, tertiary_school, bioId]);

    await client.query('COMMIT'); // Save everything to DB
    
    console.log("✅ All 3 tables updated successfully!");
    res.json({ message: "Full profile saved successfully!" });

  } catch (err) {
    await client.query('ROLLBACK'); // Undo everything if there's an error
    console.error("❌ Database Error:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    client.release(); // Close the connection
  }
});

// 4. Start the Server
app.listen(3000, () => {
  console.log("-----------------------------------------");
  console.log("🤖 Server active on http://localhost:3000");
  console.log("-----------------------------------------");
});