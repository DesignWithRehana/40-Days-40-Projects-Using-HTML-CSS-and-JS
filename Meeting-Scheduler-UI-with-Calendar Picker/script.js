// Calendar
flatpickr("#datePicker", {
    minDate: "today",
    dateFormat: "Y-m-d"
});

const slots = document.querySelectorAll(".slot");
let selectedTime = "";

// Select time slot
slots.forEach(slot => {
    slot.addEventListener("click", () => {

        slots.forEach(s => s.classList.remove("active"));
        slot.classList.add("active");

        selectedTime = slot.innerText;
    });
});

const scheduleBtn = document.getElementById("scheduleBtn");
const result = document.getElementById("result");

scheduleBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value;
    const date = document.getElementById("datePicker").value;

    if(!name || !date || !selectedTime){
        result.innerText = "Please fill all details ❗";
        return;
    }

    result.innerText = `Meeting scheduled for ${name} on ${date} at ${selectedTime} ✅`;
});