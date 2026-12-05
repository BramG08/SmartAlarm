# SmartAlarm

SmartAlarm is a client-side web app for saving alarm times and viewing them in a list.

## Technical details

- **HTML5** provides the form and native time input.
- **CSS3** styles the page with a responsive dark theme.
- **JavaScript** validates submitted times, handles the form, and updates the alarm list in the page.
- **Browser local storage** saves alarm times under the `alarms` key, so they remain available in the same browser.

The app runs entirely in the browser. It does not currently trigger an alarm sound or notification.

## How to use

1. Open `index.html` in a web browser. No installation or build step is required.
2. Choose a time using the time field.
3. Select **Set Alarm**.
4. Find saved times under **Past alarms**.

Saved times are stored locally in that browser.
