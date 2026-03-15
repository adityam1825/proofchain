async function loadCampaigns(){

const response = await fetch("http://localhost:5000/api/campaigns");

const campaigns = await response.json();

const container = document.getElementById("campaignList");

container.innerHTML="";

campaigns.forEach(c => {

const progress = Math.floor((c.raised / c.goal) * 100);

container.innerHTML += `

<div class="card">

<h3>${c.title}</h3>

<p>${c.description}</p>

<p><b>Goal:</b> ₹${c.goal}</p>

<p><b>Raised:</b> ₹${c.raised}</p>

<div class="progress">
<div class="progress-bar" style="width:${progress}%"></div>
</div>

<p>${progress}% funded</p>

<button onclick="window.location='donate.html?campaign=${c.id}'">
Donate
</button>

</div>

`;

});

}

loadCampaigns();
