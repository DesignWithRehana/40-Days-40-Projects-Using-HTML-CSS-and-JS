function convertTime(){

const time = document.getElementById("timeInput").value
const fromZone = document.getElementById("fromZone").value
const toZone = document.getElementById("toZone").value
const result = document.getElementById("result")

if(!time){
result.innerText = "Please select time"
return
}

// Create date object (today + selected time)
const [hours, minutes] = time.split(":")
const date = new Date()
date.setHours(hours, minutes)

// Convert using Intl API
const options = {
hour: "2-digit",
minute: "2-digit",
hour12: true,
timeZone: toZone
}

const converted = new Intl.DateTimeFormat("en-US", options).format(date)

result.innerText = "Converted Time: " + converted

}