function addEvent(){

const year = document.getElementById("yearInput").value
const event = document.getElementById("eventInput").value

const timeline = document.getElementById("timeline")

if(year.trim()==="" || event.trim()===""){
alert("Please enter year and event")
return
}

const item = document.createElement("div")
item.className = "timeline-item"

item.innerHTML = `

<div class="circle"></div>

<div class="content">
<h3>${year}</h3>
<p>${event}</p>
</div>

`

timeline.appendChild(item)

document.getElementById("yearInput").value=""
document.getElementById("eventInput").value=""

}