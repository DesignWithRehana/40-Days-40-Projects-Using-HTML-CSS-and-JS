async function sendMessage(){

const input = document.getElementById("userInput")
const chatBody = document.getElementById("chatBody")

const message = input.value

if(message.trim() === "") return

chatBody.innerHTML += `<div class="user-message">${message}</div>`

input.value = ""

chatBody.innerHTML += `<div class="bot-message">Typing...</div>`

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
content: message
}
]

})

})

const data = await response.json()

const reply = data.choices[0].message.content

const messages = chatBody.querySelectorAll(".bot-message")
messages[messages.length-1].innerText = reply

chatBody.scrollTop = chatBody.scrollHeight

}

document.getElementById("userInput").addEventListener("keypress",function(e){

if(e.key === "Enter"){
sendMessage()
}

})