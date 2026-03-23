let categories = []
let amounts = []

let chart

function addExpense(){

const category = document.getElementById("category").value
const amount = parseFloat(document.getElementById("amount").value)

if(!category || !amount){
alert("Enter valid data")
return
}

const index = categories.indexOf(category)

if(index > -1){

amounts[index] += amount

}else{

categories.push(category)
amounts.push(amount)

}

updateDashboard()

document.getElementById("category").value=""
document.getElementById("amount").value=""

}

function updateDashboard(){

const total = amounts.reduce((a,b)=>a+b,0)

document.getElementById("total").innerText = "₹" + total

const ctx = document.getElementById("expenseChart")

if(chart){
chart.destroy()
}

chart = new Chart(ctx,{

type:"pie",

data:{
labels:categories,
datasets:[{
data:amounts,
backgroundColor:[
"#2563eb",
"#10b981",
"#f59e0b",
"#ef4444",
"#8b5cf6"
]
}]
},

options:{
responsive:true
}

})

}