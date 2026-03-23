const blocks = document.querySelectorAll(".block")
const canvas = document.getElementById("canvas")

blocks.forEach(block => {

block.addEventListener("dragstart", e => {

e.dataTransfer.setData("type", block.dataset.type)

})

})

canvas.addEventListener("dragover", e => {
e.preventDefault()
})

canvas.addEventListener("drop", e => {

e.preventDefault()

const type = e.dataTransfer.getData("type")

const section = document.createElement("div")
section.className = "section"

if(type === "header"){
section.innerHTML = `
<h2 contenteditable="true">Editable Header</h2>
`
}

if(type === "text"){
section.innerHTML = `
<p contenteditable="true">Click here to edit this text section.</p>
`
}

if(type === "image"){
section.innerHTML = `
<img src="https://picsum.photos/600/200" style="width:100%;border-radius:6px;">
`
}

if(type === "button"){
section.innerHTML = `
<button contenteditable="true" style="padding:10px 15px;background:#2563eb;color:white;border:none;border-radius:6px;">
Editable Button
</button>
`
}

canvas.appendChild(section)

})