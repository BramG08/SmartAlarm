const newAlarmFormElement = document.getElementsByTagName("form")[0];
const newAlarmInputElement = document.getElementById("alarm-time");
const STORAGE_KEY = "alarms";
const pastAlarmsListElement = document.getElementById("past-alarms");

newAlarmFormElement.addEventListener("submit", (event) => {
    event.preventDefault();
    const newAlarm = newAlarmInputElement.value;    

    if (checkAlarmTimeInvalid(newAlarm)) {
        alert("Please enter a valid alarm time in the format HH:MM.");
        return;
    }

    storeNewAlarm(newAlarm);

    renderPastAlarms();

    newAlarmFormElement.reset();
});


function  storeNewAlarm(alarmTime) {
    const alarms = getStoredAlarms();
    alarms.push(alarmTime);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms));
}

function getStoredAlarms() {
    const data = localStorage.getItem(STORAGE_KEY);
    const alarms = data ? JSON.parse(data) : [];
    return alarms;
}

function renderPastAlarms() {
    const alarms = getStoredAlarms();

    if (alarms.length === 0) {
        pastAlarmsListElement.innerHTML = "<li>No past alarms.</li>";
        return;
    }

    pastAlarmHeader = document.createElement("h2");
    pastAlarmHeader.textContent = "Past Alarms";

    pastAlarmContainer.textContent = "";

    const pastAlarmsList = document.createElement("ul");

    alarms.forEach((alarm) => {
        const listItem = document.createElement("li");
        listItem.textContent = formatTime(alarm);
        pastAlarmsList.appendChild(listItem);
    });


    pastAlarmContainer.appendChild(pastAlarmHeader);
    pastAlarmContainer.appendChild(pastAlarmsList); 
}

function formatTime(time) {
    const [hours, minutes] = time.split(":");
    const formattedHours = hours.padStart(2, "0");
    const formattedMinutes = minutes.padStart(2, "0");
    return `${formattedHours}:${formattedMinutes}`;
}

renderPastAlarms();