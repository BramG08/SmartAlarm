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

function checkAlarmTimeInvalid(alarmTime) {
    return !/^([01]\d|2[0-3]):[0-5]\d$/.test(alarmTime);
}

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
    pastAlarmsListElement.textContent = "";

    if (alarms.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No past alarms.";
        pastAlarmsListElement.appendChild(emptyMessage);
        return;
    }

    const pastAlarmHeader = document.createElement("h2");
    pastAlarmHeader.textContent = "Past alarms";

    const pastAlarmsList = document.createElement("ul");

    alarms.forEach((alarm) => {
        const listItem = document.createElement("li");
        listItem.textContent = formatTime(alarm);
        pastAlarmsList.appendChild(listItem);
    });


    pastAlarmsListElement.appendChild(pastAlarmHeader);
    pastAlarmsListElement.appendChild(pastAlarmsList);
}

function formatTime(time) {
    const [hours, minutes] = time.split(":");
    const formattedHours = hours.padStart(2, "0");
    const formattedMinutes = minutes.padStart(2, "0");
    return `${formattedHours}:${formattedMinutes}`;
}

renderPastAlarms();