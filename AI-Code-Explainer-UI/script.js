async function explainCode(){

const code = document.getElementById("codeInput").value
const output = document.getElementById("output")

if(code.trim() === ""){
output.innerText = "Please paste some code."
return
}

output.innerText = "Analyzing code..."

const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {

method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":"Bearer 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"
},

body:JSON.stringify({

model:"openai/gpt-3.5-turbo",

messages:[
{
role:"user",
content:`Explain this code in simple terms:\n\n${code}`
}
]

})

})

const data = await response.json()

output.innerText = data.choices[0].message.content

}