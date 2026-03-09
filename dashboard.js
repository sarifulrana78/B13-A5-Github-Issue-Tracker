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


function renderIssues()
{

container.innerHTML = ""

let filtered = issues.filter(issue => {

if(currentTab === "all") return true

return issue.status.toLowerCase() === currentTab

})

document.getElementById("issueCount").innerText = filtered.length


filtered.forEach(issue => {

const status = issue.status.toLowerCase()

const border = status === "closed"
? "border-purple-500"
: "border-green-500"


const icon = status === "closed"
? `<div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">✓</div>`
: `<div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">○</div>`


let priorityColor = "bg-gray-200 text-gray-600"

if(issue.priority.toLowerCase() === "high")
priorityColor = "bg-red-100 text-red-500"

if(issue.priority.toLowerCase() === "medium")
priorityColor = "bg-yellow-100 text-yellow-600"

if(issue.priority.toLowerCase() === "low")
priorityColor = "bg-gray-200 text-gray-600"


let labels = ""

if(issue.labels)
{
issue.labels.forEach(label=>{

if(label.toLowerCase().includes("good first issue"))
return

let color="bg-orange-100 text-orange-600"

if(label.toLowerCase().includes("bug"))
color="bg-red-100 text-red-500"

if(label.toLowerCase().includes("enhancement"))
color="bg-green-100 text-green-600"

labels += `<span class="${color} text-xs px-2 py-1 rounded-full font-semibold">${label}</span>`

})
}
const card = `
<div
class="bg-white border-t-4 ${border} p-5 rounded-lg shadow cursor-pointer hover:shadow-md flex flex-col gap-3"
onclick="openModal(${issue._id || issue.id})"
>

<div class="flex justify-between">

${icon}
<span class="text-xs px-3 py-1 rounded-full ${priorityColor} font-semibold">
${issue.priority}
</span>

</div>

<h3 class="font-semibold text-lg text-gray-800">
${issue.title}
</h3>
<p class="text-sm text-gray-500">
${issue.description || ""}
</p>


<div class="flex gap-2 flex-wrap">
${labels}
</div>


<div class="border-t pt-3 text-sm text-gray-500">

<div>
#${issue.id || issue._id} by ${issue.author}
</div>

<div>
${new Date(issue.createdAt).toLocaleDateString()}
</div>

</div>

</div>
`

container.innerHTML += card

})

}
function updateCounts()
{

document.getElementById("countAll").innerText = issues.length

document.getElementById("countOpen").innerText =
issues.filter(i=>i.status==="open").length
document.getElementById("countClosed").innerText =
issues.filter(i=>i.status==="closed").length

}



const tabs = document.querySelectorAll(".tab")

tabs.forEach(tab => {
tab.addEventListener("click", () => {

tabs.forEach(t=>{
t.classList.remove("border-purple-600","text-purple-600","font-semibold")
})

tab.classList.add("border-purple-600","text-purple-600","font-semibold")

currentTab = tab.innerText.toLowerCase()

renderIssues()

})
})

document.getElementById("searchBtn").onclick = function(){

let text = document.getElementById("searchInput").value
loadIssues(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)
}

async function openModal(id)
{
const modal = document.getElementById("modal")
modal.classList.remove("hidden")
const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)

const data = await res.json()

const issue = data.data || data
document.getElementById("modalTitle").innerText = issue.title

document.getElementById("modalDescription").innerText = issue.description

document.getElementById("modalAuthor").innerText = "Opened by " + issue.author

document.getElementById("modalDate").innerText =
new Date(issue.createdAt).toLocaleDateString()

document.getElementById("modalAssignee").innerText = issue.author

document.getElementById("modalPriority").innerText = issue.priority

const statusBadge = document.getElementById("modalStatus")
if(issue.status.toLowerCase() === "closed")
{
statusBadge.innerText="Closed"

statusBadge.className="bg-purple-500 text-white text-xs px-3 py-1 rounded-full"
}
else
{
statusBadge.innerText="Opened"
statusBadge.className="bg-green-500 text-white text-xs px-3 py-1 rounded-full"
}
let labels=""

if(issue.labels)
{
issue.labels.forEach(l=>{
labels += `<span class="bg-gray-200 px-2 py-1 rounded text-xs">${l}</span>`
})
}
document.getElementById("modalLabels").innerHTML = labels
}
document.getElementById("closeModal").onclick = function(){
document.getElementById("modal").classList.add("hidden")
}