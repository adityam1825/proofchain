// Load saved receipt if page refreshes (prevents hash disappearing)
window.addEventListener("load", () => {
  const savedReceipt = localStorage.getItem("donationReceipt");
  if (savedReceipt) {
    const resultDiv = document.getElementById("result");
    if (resultDiv) resultDiv.innerHTML = savedReceipt;
  }
});

// Auto-fill NGO if user clicked from campaign
const params = new URLSearchParams(window.location.search);
const ngoParam = params.get("ngo");

if (ngoParam) {
  const ngoInput = document.getElementById("ngo");
  if (ngoInput) ngoInput.value = ngoParam;
}

// Attach donate button
const donateBtn = document.getElementById("donateBtn");
if (donateBtn) {
  donateBtn.addEventListener("click", donate);
}

async function donate() {

  const amount = document.getElementById("amount").value.trim();
  const ngo = document.getElementById("ngo").value.trim();
  const category = document.getElementById("category").value;

  const resultDiv = document.getElementById("result");

  // Validation
  if (amount === "" || ngo === "") {
    resultDiv.innerHTML =
      "<p style='color:red'>Please enter NGO name and donation amount.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>Processing donation...</p>";

  try {

    const response = await fetch("http://localhost:5000/api/donate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        amount: Number(amount),
        ngo: ngo,
        category: category
      })
    });

    const data = await response.json();

    const receiptHTML = `
      <h3 style="color:green">Donation Successful 🎉</h3>

      <p><b>Donation ID:</b> ${data.donationId}</p>

      <p><b>Amount:</b> ₹${data.amount}</p>

      <p><b>NGO:</b> ${data.ngo}</p>

      <p><b>Timestamp:</b> ${data.timestamp}</p>

      <p><b>Blockchain Proof:</b></p>

      <div style="
        background:#f3f3f3;
        padding:10px;
        border-radius:6px;
        font-size:12px;
        word-break:break-all;
        margin-bottom:10px;
      ">
        ${data.blockchainHash}
      </div>

      <button onclick="window.print()">Download Receipt</button>
    `;

    // Show receipt
    resultDiv.innerHTML = receiptHTML;

    // Save receipt so refresh won't remove it
    localStorage.setItem("donationReceipt", receiptHTML);

    // Reset form
    document.getElementById("amount").value = "";
    document.getElementById("ngo").value = "";

  } catch (error) {

    console.error(error);

    resultDiv.innerHTML =
      "<p style='color:red'>Donation failed. Please try again.</p>";

  }
}
