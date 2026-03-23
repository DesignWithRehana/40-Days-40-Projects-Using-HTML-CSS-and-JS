const speedText = document.getElementById("speed");
const fills = document.querySelectorAll(".fill");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startTest);

function startTest(){

    let fakeSpeed = Math.random() * 80 + 20; // 20–100 Mbps

    animateSpeed(fakeSpeed);
}

function animateSpeed(target){

    let current = 0;

    const interval = setInterval(()=>{

        current += target / 60;

        if(current >= target){
            current = target;
            clearInterval(interval);
        }

        speedText.innerText = current.toFixed(1);

        let degree = (current / 100) * 180;

        fills.forEach(f => {
            f.style.transform = `rotate(${degree}deg)`; 
        });

    },50);
}