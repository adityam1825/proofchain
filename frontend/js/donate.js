document.getElementById("donateBtn").addEventListener("click", donate);

async function donate(){

const amount = document.getElementById("amount").value.trim();
const ngo = document.getElementById("ngo").value.trim();
const category = document.getElementById("category").value;

if(amount === "" || ngo === ""){
alert("Please enter NGO name and amount");
return;
}

const response = await fetch("http://localhost:5000/api/donate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
amount:Number(amount),
ngo,
category
})

});

const data = await response.json();

document.getElementById("result").innerHTML = `
<h3>Donation Successful</h3>
<p><b>Donation ID:</b> ${data.donationId}</p>
<p><b>Amount:</b> ₹${data.amount}</p>
<p><b>NGO:</b> ${data.ngo}</p>
`;

}