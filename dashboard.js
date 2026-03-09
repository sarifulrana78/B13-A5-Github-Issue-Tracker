if(sessionStorage.getItem("auth") !== "true")
{
window.location.href = "index.html"
}
const API = "https://phi-lab-server.vercel.app/api/v1/lab/issues"
let issues = []
let currentTab = "all"
const container = document.getElementById("issuesContainer")
async function loadIssues(url = API)
{
const res = await fetch(url)
const data = await res.json()
issues = data.data || data
renderIssues()
updateCounts()
}
loadIssues()