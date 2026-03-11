async function trackDonation(){

  const donationId = document.getElementById("donationId").value;

  const response = await fetch(
    `http://localhost:5000/api/track/${donationId}`
  );

  const data = await response.json();

  const result = document.getElementById("result");

  if(data.message){

    result.innerHTML = "<p>Donation not found</p>";
    return;

  }

  result.innerHTML = `
  
  <h3>Donation Details</h3>

  <p><b>Donation ID:</b> ${data.donationId}</p>
  <p><b>Amount:</b> ₹${data.amount}</p>
  <p><b>NGO:</b> ${data.ngo}</p>
  <p><b>Category:</b> ${data.category}</p>
  <p><b>Date:</b> ${data.timestamp}</p>

  `;

}