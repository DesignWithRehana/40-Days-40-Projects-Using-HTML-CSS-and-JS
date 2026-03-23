const box = document.getElementById("box")

function animateBox(type){

box.className = ""

if(type !== "reset"){
box.classList.add(type)
}

}