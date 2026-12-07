# SmartAlarm

SmartAlarm is a browser-based alarm clock with a live clock, a repeating alarm tone, and a list of saved alarm times.

## Features

- Set one active alarm using the native time picker.
- View the current time in `HH:MM:SS` format.
- Hear a repeating tone when the alarm time arrives. The tone is generated with the browser's Web Audio API, so no separate sound file is needed.
- Stop a ringing alarm with **Stop Alarm**.
- Keep a local list of submitted alarm times in browser local storage.
- Use a responsive dark theme.

## How to use

1. Open `index.html` in a browser. No installation or build step is required.
2. Choose a time and select **Set Alarm**. This saves the time and arms it as the active alarm.
3. Keep the page open. When the selected time arrives, the alarm tone repeats.
4. Select **Stop Alarm** to silence it. Set another time to arm a new alarm.
5. Previously submitted times appear under **Past alarms**.

## Technical details

- **HTML5** provides the time input and alarm controls.
- **CSS3** styles the page with a responsive dark theme.
- **JavaScript** validates times, updates the clock, checks for the active alarm, and manages the alarm tone.
- **Web Audio API** generates the repeating alarm tone in the browser.
- **Browser local storage** saves submitted times under the `alarms` key. The active alarm itself is not restored after reloading the page.

The alarm runs while the page is open. A browser page cannot reliably act as a system alarm after it has been closed, and browser or device audio settings may affect playback.

## School schedule integration

SmartAlarm currently requires the alarm time to be set manually. It does not connect to Magister, Osiris, or another school timetable system yet.

Automatic schedule-based alarms depend on what the school enables during its move to Osiris, such as a personal iCalendar timetable feed or an approved student API. Once that option is known, the app could read upcoming lessons and set the alarm based on the first lesson of each day plus a chosen preparation or travel buffer.
