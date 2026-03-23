let chart;

async function loadWeather(){

const url = "https://api.open-meteo.com/v1/forecast?latitude=19.07&longitude=72.87&hourly=temperature_2m";

const response = await fetch(url);

const data = await response.json();

const labels = data.hourly.time.slice(0,12);
const temps = data.hourly.temperature_2m.slice(0,12);

createChart(labels,temps);

}

function createChart(labels,temps){

const ctx = document.getElementById("weatherChart");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{

type:"line",

data:{
labels:labels,
datasets:[{
label:"Temperature (°C)",
data:temps,
borderColor:"#2563eb",
backgroundColor:"rgba(37,99,235,0.2)",
fill:true,
tension:0.4
}]
},

options:{
responsive:true
}

});

}