function openWebsite(){

const url = document.getElementById("urlInput").value

if(url.trim() === ""){
alert("Please enter a website URL")
return
}

window.open(url, "_blank")

}

function checkAccessibility(){

const html = document.getElementById("htmlInput").value
const results = document.getElementById("results")

results.innerHTML = ""

if(html.trim() === ""){
results.innerHTML = `<div class="issue">Please paste HTML code.</div>`
return
}

const parser = new DOMParser()
const doc = parser.parseFromString(html, "text/html")

let issues = 0

// Check images
const images = doc.querySelectorAll("img")

images.forEach(img=>{
if(!img.hasAttribute("alt") || img.alt.trim()===""){
addIssue("Image missing alt text.")
issues++
}
})

// Check headings
const headings = doc.querySelectorAll("h1,h2,h3,h4,h5,h6")
let lastLevel = 0

headings.forEach(h=>{
const level = parseInt(h.tagName[1])

if(level - lastLevel > 1){
addIssue("Heading structure skipped a level.")
issues++
}

lastLevel = level
})

// Check links
const links = doc.querySelectorAll("a")

links.forEach(link=>{
if(link.textContent.trim().toLowerCase() === "click here"){
addIssue("Link text 'Click here' is not descriptive.")
issues++
}
})

if(issues === 0){
results.innerHTML = `<div class="success">No accessibility issues found.</div>`
}

}

function addIssue(text){

const results = document.getElementById("results")

const div = document.createElement("div")

div.className = "issue"

div.innerText = text

results.appendChild(div)

}