const bgColor = document.getElementById("bgColor")
const textColor = document.getElementById("textColor")
const accentColor = document.getElementById("accentColor")
const fontSelect = document.getElementById("fontSelect")

bgColor.addEventListener("input", function(){
document.documentElement.style.setProperty("--bg-color", this.value)
})

textColor.addEventListener("input", function(){
document.documentElement.style.setProperty("--text-color", this.value)
})

accentColor.addEventListener("input", function(){
document.documentElement.style.setProperty("--accent-color", this.value)
})

fontSelect.addEventListener("change", function(){
document.documentElement.style.setProperty("--font-family", this.value)
})