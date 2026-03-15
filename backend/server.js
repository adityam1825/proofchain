const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const donationRoutes = require("./routes/donationRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api", donationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ProofChain server running on port ${PORT}`);
});
