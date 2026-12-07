const newAlarmFormElement = document.getElementById("alarm-form");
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
    alarm.setAlarm(newAlarm);
    newAlarmFormElement.reset();
});

function checkAlarmTimeInvalid(alarmTime) {
    return !/^([01]\d|2[0-3]):[0-5]\d$/.test(alarmTime);
}

function storeNewAlarm(alarmTime) {
    const alarms = getStoredAlarms();
    alarms.push(alarmTime);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms));
}

function getStoredAlarms() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    try {
        const alarms = JSON.parse(data);
        return Array.isArray(alarms) ? alarms : [];
    } catch {
        return [];
    }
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

    alarms.forEach((savedAlarm) => {
        const listItem = document.createElement("li");
        listItem.textContent = formatTime(savedAlarm);
        pastAlarmsList.appendChild(listItem);
    });

    pastAlarmsListElement.append(pastAlarmHeader, pastAlarmsList);
}

function formatTime(time) {
    const [hours, minutes] = time.split(":");
    return `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`;
}

renderPastAlarms();
