var alarm = {
    aNow: null,
    status: null,
    stopButton: null,
    activeTime: null,
    lastTriggeredDate: null,
    audioContext: null,
    oscillator: null,
    gain: null,
    beepTimer: null,
    beepIsOn: false,

    init: () => {
        alarm.aNow = document.getElementById("aNow");
        alarm.status = document.getElementById("alarm-status");
        alarm.stopButton = document.getElementById("stop-alarm");
        alarm.stopButton.addEventListener("click", alarm.stop);
        setInterval(alarm.tick, 1000);
        alarm.tick();
    },

    setAlarm: (time) => {
        alarm.stopSound();
        alarm.activeTime = time;
        alarm.lastTriggeredDate = null;
        alarm.status.textContent = `Alarm set for ${time}. Keep this page open.`;
        alarm.stopButton.hidden = true;

        // Resume the audio context from the Set Alarm click to meet browser autoplay rules.
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            alarm.audioContext ??= new AudioContextClass();
            alarm.audioContext.resume().catch(() => {});
        }
    },

    tick: () => {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const seconds = String(now.getSeconds()).padStart(2, "0");
        const currentTime = `${hours}:${minutes}`;
        alarm.aNow.textContent = `${currentTime}:${seconds}`;

        const today = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
        if (alarm.activeTime === currentTime && alarm.lastTriggeredDate !== today) {
            alarm.lastTriggeredDate = today;
            alarm.ring();
        }
    },

    ring: () => {
        if (!alarm.audioContext) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) {
                alarm.status.textContent = "The alarm time arrived, but this browser does not support audio playback.";
                alarm.stopButton.hidden = false;
                return;
            }
            alarm.audioContext = new AudioContextClass();
        }

        alarm.audioContext.resume().catch(() => {});
        alarm.oscillator = alarm.audioContext.createOscillator();
        alarm.gain = alarm.audioContext.createGain();
        alarm.oscillator.type = "sine";
        alarm.oscillator.frequency.value = 880;
        alarm.gain.gain.value = 0;
        alarm.oscillator.connect(alarm.gain);
        alarm.gain.connect(alarm.audioContext.destination);
        alarm.oscillator.start();
        alarm.beepIsOn = false;
        alarm.beepTimer = setInterval(() => {
            alarm.beepIsOn = !alarm.beepIsOn;
            alarm.gain.gain.setTargetAtTime(alarm.beepIsOn ? 0.2 : 0, alarm.audioContext.currentTime, 0.02);
        }, 500);
        alarm.status.textContent = `Alarm ringing (${alarm.activeTime}). Press Stop Alarm to silence it.`;
        alarm.stopButton.hidden = false;
    },

    stop: () => {
        alarm.stopSound();
        alarm.activeTime = null;
        alarm.status.textContent = "Alarm stopped. Set a new time to arm another alarm.";
        alarm.stopButton.hidden = true;
    },

    stopSound: () => {
        if (alarm.beepTimer !== null) {
            clearInterval(alarm.beepTimer);
            alarm.beepTimer = null;
        }
        if (alarm.oscillator) {
            try {
                alarm.oscillator.stop();
            } catch {}
            alarm.oscillator.disconnect();
            alarm.oscillator = null;
        }
        if (alarm.gain) {
            alarm.gain.disconnect();
            alarm.gain = null;
        }
    }
};

window.addEventListener("load", alarm.init);
