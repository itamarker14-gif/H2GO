# H2GO - Smart Hydration Tracker

H2GO is a responsive, single-page web application designed to help users track their daily hydration. Through personalized goals, contextual reminders, and a fun gamified virtual plant, H2GO turns building healthy hydration habits into an engaging experience.

## Features
- **Personalized Hydration Goals**: Automatically calculates daily water targets based on your age, weight, and activity level.
- **Quick Logging**: One-tap buttons for common beverage sizes (250ml, 500ml, 1L), plus a custom logging option.
- **Beverage Coefficients**: Adjusts hydration values based on what you drink (e.g., Water is 100%, Coffee is 85%).
- **The Virtual Plant (Gamification)**: Watch your personal oasis grow as you log water! The plant wilts if you forget to drink, and blooms when you hit your daily goal.
- **Daily Streaks**: Maintain daily streaks for hitting your target consistently.
- **Offline First**: Runs completely in the browser and saves data locally (`localStorage`). No internet connection required!

## Technologies Used
- HTML5
- CSS3 (Vanilla, custom custom variables, glassmorphism)
- JavaScript (Vanilla, ES6)
- FontAwesome (Icons)

## Setup & Usage
This is a static web application with no backend or complex build tools. To run it:
1. Clone this repository or download the files.
2. Open `index.html` in your favorite modern web browser.
3. Complete the onboarding screen to set your goal, and start logging!

## Project Structure
- `index.html`: The main structural layout and UI of the application.
- `style.css`: Contains all the "aquatic" theme styling, responsive breakpoints, and animations.
- `app.js`: Connects the UI to the logical models (hydration tracking, goal calculation, and `localStorage` persistence).
- `prd.md`: The original Product Requirements Document outlining the scope and features.
- `instructions.md`: A user-facing manual with instructions on how to navigate the app.

---
Stay Hydrated! 💧🌿
