async function loadStats(){

const res = await fetch("http://localhost:5000/api/stats");
const data = await res.json();

document.getElementById("stats").innerHTML = `
<p>Total Donations: ₹${data.totalDonations}</p>
<p>Total Transactions: ${data.totalTransactions}</p>
`;

}

loadStats();
