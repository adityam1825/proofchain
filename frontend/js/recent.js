async function loadRecent(){

const response = await fetch("http://localhost:5000/api/recent");

const donations = await response.json();

const container = document.getElementById("recentDonations");

container.innerHTML = "";

donations.forEach(d => {

container.innerHTML += `
<div class="card">
<p>₹${d.amount} donated to <b>${d.ngo}</b></p>
<p style="font-size:12px;color:gray">${d.timestamp}</p>
</div>
`;

});

}

/* refresh every 5 seconds */

setInterval(loadRecent,5000);

loadRecent();
