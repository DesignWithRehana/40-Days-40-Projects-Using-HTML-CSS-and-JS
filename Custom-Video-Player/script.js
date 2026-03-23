const video = document.getElementById("video")
const playBtn = document.getElementById("playBtn")
const progress = document.getElementById("progress")
const volume = document.getElementById("volume")
const fullscreen = document.getElementById("fullscreen")

// Play / Pause
playBtn.addEventListener("click", () => {

if(video.paused){
video.play()
playBtn.innerText = "Pause"
}else{
video.pause()
playBtn.innerText = "Play"
}

})

// Update progress bar
video.addEventListener("timeupdate", () => {

const percent = (video.currentTime / video.duration) * 100
progress.value = percent

})

// Seek video
progress.addEventListener("input", () => {

video.currentTime = (progress.value / 100) * video.duration

})

// Volume control
volume.addEventListener("input", () => {

video.volume = volume.value

})

// Fullscreen
fullscreen.addEventListener("click", () => {

video.requestFullscreen()

})