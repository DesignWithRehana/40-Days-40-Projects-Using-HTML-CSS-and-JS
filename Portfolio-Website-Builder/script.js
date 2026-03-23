function createWebsite(){

const name=document.getElementById("name").value || "Your Name"
const role=document.getElementById("role").value || "Your Role"
const about=document.getElementById("about").value || "About you"
const email=document.getElementById("email").value || "example@email.com"

const skills=document.getElementById("skills").value
.split(",")
.filter(s=>s.trim()!=="")
.map(s=>`<span>${s.trim()}</span>`)
.join("")

const projects=document.getElementById("projects").value
.split(",")
.filter(p=>p.trim()!=="")
.map(p=>`<div class="project">${p.trim()}</div>`)
.join("")

document.body.innerHTML=`

<nav>
<div><strong>${name}</strong></div>

<div>
<a href="#about">About</a>
<a href="#skills">Skills</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>
</div>
</nav>


<div class="hero">
<h1>${name}</h1>
<h3>${role}</h3>
</div>


<section id="about">
<h2>About Me</h2>
<p>${about}</p>
</section>


<section id="skills">
<h2>Skills</h2>
<div class="skills">
${skills}
</div>
</section>


<section id="projects">
<h2>Projects</h2>
${projects}
</section>


<section id="contact" class="contact">
<h2>Contact</h2>
<p>Email: ${email}</p>
</section>

`

}