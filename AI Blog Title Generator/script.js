function generateTitles(){

const topic = document.getElementById("topic").value.trim()
const titlesDiv = document.getElementById("titles")

if(topic === ""){
titlesDiv.innerHTML = "Please enter a topic"
return
}

const templates = [

"10 Powerful Tips for " + topic,
"The Ultimate Guide to " + topic,
"How to Master " + topic + " in 2025",
"Beginner’s Guide to " + topic,
"7 Mistakes to Avoid in " + topic,
"Why " + topic + " is Important Today",
"Step-by-Step Guide to " + topic,
"Top Strategies for " + topic,
"The Future of " + topic,
"Everything You Need to Know About " + topic

]

titlesDiv.innerHTML=""

templates.forEach(title => {

const div = document.createElement("div")

div.className = "title-card"

div.innerText = title

div.onclick = () => {
navigator.clipboard.writeText(title)
alert("Title copied!")
}

titlesDiv.appendChild(div)

})

}