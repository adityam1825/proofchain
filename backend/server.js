const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const donationRoutes = require("./routes/donationRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api", donationRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log("ProofChain server running on port " + PORT);
});