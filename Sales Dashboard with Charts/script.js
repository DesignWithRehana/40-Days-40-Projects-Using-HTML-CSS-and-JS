function generateDashboard(){

const months = document.getElementById("months").value.split(",")
const sales = document.getElementById("sales").value.split(",").map(Number)

const products = document.getElementById("products").value.split(",")
const productSales = document.getElementById("productSales").value.split(",").map(Number)

const totalRevenue = sales.reduce((a,b)=>a+b,0)
const totalOrders = sales.length * 50
const customers = Math.floor(totalOrders * 0.7)

document.getElementById("dashboard").innerHTML = `

<h2>Sales Dashboard</h2>

<div class="stats">

<div class="card">
<h3>Total Revenue</h3>
<p>$${totalRevenue}</p>
</div>

<div class="card">
<h3>Total Orders</h3>
<p>${totalOrders}</p>
</div>

<div class="card">
<h3>Customers</h3>
<p>${customers}</p>
</div>

</div>

<div class="charts">

<div class="chart-box">
<canvas id="salesChart"></canvas>
</div>

<div class="chart-box">
<canvas id="productChart"></canvas>
</div>

</div>

`

const salesCtx = document.getElementById("salesChart")

new Chart(salesCtx,{
type:"line",
data:{
labels:months,
datasets:[{
label:"Sales",
data:sales,
borderColor:"#2563eb",
backgroundColor:"rgba(37,99,235,0.2)",
fill:true
}]
}
})

const productCtx = document.getElementById("productChart")

new Chart(productCtx,{
type:"pie",
data:{
labels:products,
datasets:[{
data:productSales,
backgroundColor:["#2563eb","#10b981","#f59e0b","#ef4444"]
}]
}
})

}