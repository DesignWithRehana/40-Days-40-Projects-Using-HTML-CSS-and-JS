function generateHeatmap(){

const data = document.getElementById("activityData").value
.split(",")
.map(Number)

const container = document.getElementById("heatmap")

container.innerHTML=""

data.forEach(value => {

const cell = document.createElement("div")

cell.className = "cell"

let color

if(value === 0){
color = "#e5e7eb"
}
else if(value < 3){
color = "#bfdbfe"
}
else if(value < 6){
color = "#60a5fa"
}
else if(value < 9){
color = "#2563eb"
}
else{
color = "#1e3a8a"
}

cell.style.background = color

container.appendChild(cell)

})

}