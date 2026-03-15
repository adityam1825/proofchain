const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/proofchain.db");

db.serialize(() => {

db.run(`
INSERT INTO campaigns (title,description,goal,ngo)
VALUES
("Education for Children","Provide books and supplies",50000,"HelpingHands"),
("Flood Relief","Support flood victims",80000,"DisasterCare"),
("Animal Rescue","Rescue injured animals",30000,"AnimalTrust")
`);

});

console.log("Campaigns added");