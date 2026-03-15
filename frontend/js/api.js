const API_BASE = "http://localhost:5000/api";

export async function getCampaigns(){
  const res = await fetch(`${API_BASE}/campaigns`);
  return res.json();
}

export async function donate(data){
  const res = await fetch(`${API_BASE}/donate`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify(data)
  });
  return res.json();
}

export async function trackDonation(id){
  const res = await fetch(`${API_BASE}/track/${id}`);
  return res.json();
}

export async function getStats(){
  const res = await fetch(`${API_BASE}/stats`);
  return res.json();
}

export async function getRecent(){
  const res = await fetch(`${API_BASE}/recent`);
  return res.json();
}
