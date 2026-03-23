async function generateNames(){

const keyword = document.getElementById("keyword").value
const result = document.getElementById("result")

if(keyword.trim() === ""){
result.innerText = "Please enter a keyword."
return
}

result.innerText = "Generating AI business names..."

const response = await fetch("https://openrouter.ai/api/v1/chat/completions",{

method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":"Bearer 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"
},

body:JSON.stringify({

model:"openai/gpt-4o-mini",

messages:[
{
role:"user",
content:`Generate 10 creative startup business names for a company related to "${keyword}". Only return the names in a list.`
}
]

})

})

const data = await response.json()

result.innerText = data.choices[0].message.content

}