const longUrlInput = document.getElementById("longUrl");
const shortenBtn = document.getElementById("shortenBtn");
const linksContainer = document.getElementById("linksContainer");
const errorDiv = document.getElementById("error");

let links = JSON.parse(localStorage.getItem("shortLinks")) || [];

/* Generate random short code */

function generateCode(length = 6){
const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let code = "";

for(let i=0;i<length;i++){
code += chars.charAt(Math.floor(Math.random()*chars.length));
}

return code;
}

/* Validate URL */

function isValidURL(url){
try{
new URL(url);
return true;
}catch{
return false;
}
}

/* Save links */

function saveLinks(){
localStorage.setItem("shortLinks", JSON.stringify(links));
}

/* Render links */

function renderLinks(){

linksContainer.innerHTML = "";

links.forEach((link,index)=>{

const card = document.createElement("div");
card.className = "link-card";

card.innerHTML = `
<div class="link-info">
<div>${link.original}</div>
<div class="short-url" data-index="${index}">
http://short.ly/${link.code}
</div>
<small>Clicks: ${link.clicks}</small>
</div>

<div class="actions">
<button class="small-btn copy-btn" data-index="${index}">Copy</button>
<button class="small-btn delete-btn" data-index="${index}">Delete</button>
</div>
`;

linksContainer.appendChild(card);

});

}

/* Shorten URL */

shortenBtn.addEventListener("click", ()=>{

const url = longUrlInput.value.trim();

if(!isValidURL(url)){
errorDiv.innerText = "Please enter a valid URL (include https://)";
return;
}

errorDiv.innerText = "";

const newLink = {
original:url,
code:generateCode(),
clicks:0
};

links.unshift(newLink);

saveLinks();

renderLinks();

longUrlInput.value="";

});

/* Copy / Delete / Click tracking */

linksContainer.addEventListener("click",(e)=>{

// Copy link

if(e.target.classList.contains("copy-btn")){

const index = e.target.dataset.index;

const shortUrl = `http://short.ly/${links[index].code}`;

navigator.clipboard.writeText(shortUrl);

alert("Copied!");

}

// Delete link

if(e.target.classList.contains("delete-btn")){

const index = e.target.dataset.index;

links.splice(index,1);

saveLinks();

renderLinks();

}

// Track clicks

if(e.target.classList.contains("short-url")){

const index = e.target.dataset.index;

links[index].clicks++;

saveLinks();

renderLinks();

window.open(links[index].original,"_blank");

}

});

/* Enter key support */

longUrlInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){
shortenBtn.click();
}

});

renderLinks();