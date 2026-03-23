const surveyData = {

labels:[
"Very Satisfied",
"Satisfied",
"Neutral",
"Unsatisfied",
"Very Unsatisfied"
],

values:[45,30,15,7,3]

}

function loadDashboard(){

const total = surveyData.values.reduce((a,b)=>a+b,0)

document.getElementById("totalResponses").innerText = total

let ratingScore = (
surveyData.values[0]*5 +
surveyData.values[1]*4 +
surveyData.values[2]*3 +
surveyData.values[3]*2 +
surveyData.values[4]*1
)

let avg = (ratingScore / total).toFixed(1)

document.getElementById("avgRating").innerText = avg

drawChart()

}

function drawChart(){

const ctx = document.getElementById("surveyChart")

new Chart(ctx,{

type:"pie",

data:{

labels:surveyData.labels,

datasets:[{

data:surveyData.values,

backgroundColor:[
"#22c55e",
"#3b82f6",
"#facc15",
"#f97316",
"#ef4444"
]

}]

},

options:{
responsive:true
}

})

}

loadDashboard()