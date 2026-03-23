const toggle = document.getElementById("priceToggle")
const prices = document.querySelectorAll(".price")

toggle.addEventListener("change", () => {

prices.forEach(price => {

const month = price.getAttribute("data-month")
const year = price.getAttribute("data-year")

if(toggle.checked){

price.innerText = "₹" + year

}else{

price.innerText = "₹" + month

}

})

})