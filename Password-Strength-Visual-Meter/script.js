const password = document.getElementById("password")
const bar = document.getElementById("strengthBar")
const text = document.getElementById("strengthText")
const toggle = document.getElementById("togglePassword")

// Show / Hide Password
toggle.addEventListener("click", () => {

const type = password.getAttribute("type") === "password" ? "text" : "password"
password.setAttribute("type", type)

toggle.textContent = type === "password" ? "👁" : "🙈"

})

// Strength Checker
password.addEventListener("input", () => {

const value = password.value
let strength = 0

const hasLength = value.length >= 8
const hasUpper = /[A-Z]/.test(value)
const hasNumber = /[0-9]/.test(value)
const hasSpecial = /[^A-Za-z0-9]/.test(value)

// Update rules
document.getElementById("length").classList.toggle("valid", hasLength)
document.getElementById("uppercase").classList.toggle("valid", hasUpper)
document.getElementById("number").classList.toggle("valid", hasNumber)
document.getElementById("special").classList.toggle("valid", hasSpecial)

// Calculate strength
if(hasLength) strength++
if(hasUpper) strength++
if(hasNumber) strength++
if(hasSpecial) strength++

// Update UI
if(strength === 0){
bar.style.width = "0%"
text.innerText = "Strength:"
}
else if(strength === 1){
bar.style.width = "25%"
bar.style.background = "red"
text.innerText = "Weak"
}
else if(strength === 2){
bar.style.width = "50%"
bar.style.background = "orange"
text.innerText = "Medium"
}
else if(strength === 3){
bar.style.width = "75%"
bar.style.background = "yellowgreen"
text.innerText = "Good"
}
else{
bar.style.width = "100%"
bar.style.background = "green"
text.innerText = "Strong"
}

})