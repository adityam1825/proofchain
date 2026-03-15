const SHA256 = require("crypto-js/sha256");

function generateBlockchainHash(data) {

const stringData = JSON.stringify(data);

const hash = SHA256(stringData).toString();

return hash;

}

module.exports = { generateBlockchainHash };
