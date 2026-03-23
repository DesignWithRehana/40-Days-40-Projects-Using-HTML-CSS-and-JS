function generatePlan(){

const subjects = document.getElementById("subjects").value
.split(",")
.map(s => s.trim())
.filter(s => s !== "")

const hours = parseInt(document.getElementById("hours").value)

const days = parseInt(document.getElementById("days").value)

const planDiv = document.getElementById("plan")

if(subjects.length === 0 || !hours || !days){
planDiv.innerHTML = "Please enter all fields."
return
}

planDiv.innerHTML=""

let subjectIndex = 0

for(let d=1; d<=days; d++){

let content = ""

for(let h=1; h<=hours; h++){

const subject = subjects[subjectIndex]

content += `<li>${subject}</li>`

subjectIndex++

if(subjectIndex >= subjects.length){
subjectIndex = 0
}

}

planDiv.innerHTML += `

<div class="day-card">

<h3>Day ${d}</h3>

<ul>

${content}

</ul>

</div>

`

}

}