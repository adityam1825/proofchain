const express = require("express");
const router = express.Router();
const db = require("../database");

const { generateBlockchainHash } = require("../blockchain");


/* -----------------------------
   Generate Unique Donation ID
------------------------------*/
function generateDonationId(){
  return "PCN" + Date.now();
}


/* -----------------------------
   Donate API
------------------------------*/
router.post("/donate",(req,res)=>{

const { amount, ngo, category } = req.body;

if(!amount || !ngo){
return res.json({
message:"Invalid donation. Amount and NGO required."
});
}

const donationId = generateDonationId();
const timestamp = new Date().toISOString();

/* Generate Blockchain Proof */

const blockchainHash = generateBlockchainHash({
donationId,
amount,
ngo,
timestamp
});

/* Insert Donation */

db.run(
`INSERT INTO donations (donationId, amount, ngo, category, timestamp)
VALUES (?, ?, ?, ?, ?)`,
[
donationId,
Number(amount),
ngo.trim(),
category,
timestamp
],
function(err){

if(err){
console.error(err);
return res.status(500).json({
message:"Database error"
});
}

/* Update Campaign Raised Amount */

db.run(
`UPDATE campaigns SET raised = raised + ? WHERE ngo = ?`,
[Number(amount), ngo]
);

res.json({
message:"Donation successful",
donationId,
amount:Number(amount),
ngo,
category,
timestamp,
blockchainHash
});

});

});


/* -----------------------------
   Track Donation API
------------------------------*/
router.get("/track/:id",(req,res)=>{

const id = req.params.id.trim();

db.get(
`SELECT * FROM donations WHERE donationId = ?`,
[id],
(err,row)=>{

if(err){
console.error(err);
return res.status(500).json({
message:"Database error"
});
}

if(!row){
return res.json({
message:"Donation not found"
});
}

res.json(row);

});

});


/* -----------------------------
   Dashboard Statistics API
------------------------------*/
router.get("/stats",(req,res)=>{

db.all(`SELECT * FROM donations`,[],(err,rows)=>{

if(err){
return res.status(500).send(err);
}

const totalDonations = rows.reduce(
(sum,d)=> sum + Number(d.amount),
0
);

const totalTransactions = rows.length;

res.json({
totalDonations,
totalTransactions
});

});

});


/* -----------------------------
   Campaigns API
------------------------------*/
router.get("/campaigns",(req,res)=>{

db.all(`SELECT * FROM campaigns`,[],(err,rows)=>{

if(err){
return res.status(500).send(err);
}

res.json(rows);

});

});


/* -----------------------------
   Recent Donations Feed
------------------------------*/
router.get("/recent",(req,res)=>{

db.all(
`SELECT donationId, amount, ngo, timestamp 
FROM donations 
ORDER BY id DESC LIMIT 5`,
[],
(err,rows)=>{

if(err){
return res.status(500).send(err);
}

res.json(rows);

});

});


/* -----------------------------
   Debug Route (All Donations)
------------------------------*/
router.get("/all",(req,res)=>{

db.all(`SELECT * FROM donations`,[],(err,rows)=>{

if(err){
return res.status(500).send(err);
}

res.json(rows);

});

});


module.exports = router;
