async function loadStats(){

  const response = await fetch("http://localhost:5000/api/stats");

  const data = await response.json();

  document.getElementById("totalDonations").innerText =
  "₹" + data.totalDonations;

  document.getElementById("totalTransactions").innerText =
  data.totalTransactions;

}

loadStats();