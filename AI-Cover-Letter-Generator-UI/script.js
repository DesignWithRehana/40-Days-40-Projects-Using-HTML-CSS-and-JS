function generateLetter(){

const name=document.getElementById("name").value
const role=document.getElementById("role").value
const company=document.getElementById("company").value
const skills=document.getElementById("skills").value
const experience=document.getElementById("experience").value

const letter = `Dear Hiring Manager,

My name is ${name}, and I am excited to apply for the ${role} position at ${company}.

With my experience in ${skills}, I believe I can contribute effectively to your team. ${experience}

I am passionate about delivering quality work and continuously improving my skills to support company goals.

I would welcome the opportunity to discuss how my skills and experience can benefit ${company}.

Thank you for your time and consideration.

Sincerely,
${name}
`

document.getElementById("output").value = letter

}

function copyLetter(){

const text=document.getElementById("output")

text.select()

document.execCommand("copy")

alert("Cover letter copied!")

}