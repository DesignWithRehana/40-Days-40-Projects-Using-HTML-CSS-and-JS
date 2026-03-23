function analyzeResume(){

const resumeText = document.getElementById("resumeText").value.toLowerCase()

const jobSkills = document.getElementById("jobSkills").value
.toLowerCase()
.split(",")
.map(skill => skill.trim())

const resultDiv = document.getElementById("result")

if(resumeText === "" || jobSkills.length === 0){
resultDiv.innerHTML = "Please enter resume and skills"
return
}

let matchedSkills = []

jobSkills.forEach(skill => {

if(resumeText.includes(skill)){
matchedSkills.push(skill)
}

})

let score = Math.round((matchedSkills.length / jobSkills.length) * 100)

resultDiv.innerHTML = `

<div class="score">Skill Match Score: ${score}%</div>

<h3>Matched Skills</h3>

<div>
${matchedSkills.map(skill => `<span class="skill">${skill}</span>`).join("")}
</div>

`

}