const input = document.getElementById("markdownInput")
const preview = document.getElementById("preview")

function updatePreview(){

const markdownText = input.value

const html = marked.parse(markdownText)

preview.innerHTML = html

}

input.addEventListener("input", updatePreview)

updatePreview()