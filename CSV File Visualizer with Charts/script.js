document.getElementById("csvFile").addEventListener("change", handleFile)

function handleFile(event){

const file = event.target.files[0]

if(!file) return

const reader = new FileReader()

reader.onload = function(e){

const text = e.target.result

parseCSV(text)

}

reader.readAsText(file)

}

function parseCSV(data){

const rows = data.split("\n").map(row => row.split(","))

const labels = []
const values = []

for(let i=1;i<rows.length;i++){

labels.push(rows[i][0])
values.push(parseFloat(rows[i][1]))

}

drawChart(labels, values)

}

function drawChart(labels, values){

const ctx = document.getElementById("chartCanvas")

new Chart(ctx,{

type:"bar",

data:{
labels:labels,
datasets:[{
label:"CSV Data",
data:values,
backgroundColor:"#2563eb"
}]
},

options:{
responsive:true
}

})

}