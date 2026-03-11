// DOM Elements
const onboardingModal = document.getElementById('onboarding-modal');
const instructionsModal = document.getElementById('instructions-modal');
const dashboard = document.getElementById('dashboard');
const onboardingForm = document.getElementById('onboarding-form');

// Inputs
const ageInput = document.getElementById('user-age');
const weightInput = document.getElementById('user-weight');
const genderInput = document.getElementById('user-gender');
const activityInput = document.getElementById('user-activity');

// Dashboard Elements
const todayDateEl = document.getElementById('today-date');
const currentAmountEl = document.getElementById('current-amount');
const dailyGoalTextEl = document.getElementById('daily-goal-text');
const progressCircle = document.querySelector('.progress-ring__circle');
const streakDaysEl = document.getElementById('streak-days');
const plantVisual = document.getElementById('plant-visual');
const plantIcon = document.getElementById('plant-icon');
const plantStatusText = document.getElementById('plant-status-text');

// Buttons & Log inputs
const settingsBtn = document.getElementById('settings-btn');
const helpBtn = document.getElementById('help-btn');
const closeInstructionsBtn = document.getElementById('close-instructions-btn');
const gotItBtn = document.getElementById('got-it-btn');
const quickBtns = document.querySelectorAll('.quick-btn');
const customLogBtn = document.getElementById('custom-log-btn');
const customAmountInput = document.getElementById('custom-amount');
const customTypeSelect = document.getElementById('custom-type');

// App State
let appState = {
    user: {
        age: null,
        weight: null,
        gender: null,
        activityLevel: null,
        goal: 2000 // default fallback
    },
    hydration: {
        currentAmount: 0,
        lastLogDate: null,
        streak: 0
    }
};

// Beverage Hydration Coefficients
const coeffs = {
    water: 1.0,
    coffee: 0.85,
    juice: 0.90
};

// SVG Progress Ring setup
const radius = progressCircle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;
progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = circumference;

// Initialize app
function init() {
    // Set Date
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    todayDateEl.textContent = new Date().toLocaleDateString('en-US', options);

    loadData();
    checkNewDay();

    if (!appState.user.goal || appState.user.weight === null) {
        showOnboarding();
    } else {
        showDashboard();
        updateUI();
    }
}

// Data Management
function loadData() {
    const savedData = localStorage.getItem('h2go_state');
    if (savedData) {
        appState = JSON.parse(savedData);
    }
}

function saveData() {
    localStorage.setItem('h2go_state', JSON.stringify(appState));
}

function checkNewDay() {
    const today = new Date().toDateString();
    if (appState.hydration.lastLogDate && appState.hydration.lastLogDate !== today) {
        // Did they hit their goal yesterday?
        if (appState.hydration.currentAmount >= appState.user.goal) {
            appState.hydration.streak += 1;
            // Optionally reward streaks here
            if ([3, 7, 30].includes(appState.hydration.streak)) {
                notifyUser(`Congratulations! You hit a ${appState.hydration.streak}-day streak!`);
            }
        } else {
            appState.hydration.streak = 0; // Reset streak if missed
        }
        
        // Reset current amount for the new day
        appState.hydration.currentAmount = 0;
        appState.hydration.lastLogDate = today;
        saveData();
    } else if (!appState.hydration.lastLogDate) {
        appState.hydration.lastLogDate = today;
    }
}

// Navigation
function showOnboarding() {
    dashboard.classList.add('hidden');
    onboardingModal.classList.remove('hidden');
    if(appState.user.weight) weightInput.value = appState.user.weight;
    if(appState.user.age) ageInput.value = appState.user.age;
    if(appState.user.gender) genderInput.value = appState.user.gender;
    if(appState.user.activityLevel) activityInput.value = appState.user.activityLevel;
}

function showDashboard() {
    onboardingModal.classList.add('hidden');
    instructionsModal.classList.add('hidden');
    dashboard.classList.remove('hidden');
}

function showInstructions() {
    instructionsModal.classList.remove('hidden');
}

function hideInstructions() {
    instructionsModal.classList.add('hidden');
}

// Event Listeners
onboardingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Calculate Goal
    // Formula: Total Water (ml) = Weight (kg) × 35
    const weight = parseFloat(weightInput.value);
    const activityLevel = parseFloat(activityInput.value);
    
    // Adjust based on activity
    let goal = (weight * 35) * activityLevel;
    
    appState.user = {
        age: parseInt(ageInput.value),
        weight: weight,
        gender: genderInput.value,
        activityLevel: activityLevel,
        goal: Math.round(goal)
    };
    
    saveData();
    showDashboard();
    updateUI();
});

settingsBtn.addEventListener('click', showOnboarding);
helpBtn.addEventListener('click', showInstructions);
closeInstructionsBtn.addEventListener('click', hideInstructions);
gotItBtn.addEventListener('click', hideInstructions);

// Logging Logic
function logWater(amount, type) {
    const coefficient = coeffs[type] || 1.0;
    const effectiveAmount = amount * coefficient;
    
    appState.hydration.currentAmount += effectiveAmount;
    appState.hydration.lastLogDate = new Date().toDateString();
    
    saveData();
    updateUI();
    
    // Haptic feedback (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const amount = parseInt(btn.getAttribute('data-amount'));
        const type = btn.getAttribute('data-type');
        logWater(amount, type);
    });
});

customLogBtn.addEventListener('click', () => {
    const amount = parseInt(customAmountInput.value);
    const type = customTypeSelect.value;
    
    if (amount && amount > 0) {
        logWater(amount, type);
        customAmountInput.value = ''; // clear input
    }
});

// UI Updates
function setProgress(percent) {
    // cap percent at 100
    const boundedPercent = Math.min(percent, 100);
    const offset = circumference - (boundedPercent / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
    
    // Change color based on completion
    if(boundedPercent >= 100) {
        progressCircle.style.stroke = '#2ecc71'; // Green when complete
    } else {
        progressCircle.style.stroke = 'var(--cyan)';
    }
}

function updatePlant(percent) {
    plantVisual.className = 'plant-visual'; // reset
    plantIcon.className = 'fa-solid'; // reset icon classes
    
    if (percent === 0) {
        plantVisual.classList.add('wilted');
        plantIcon.classList.add('fa-seedling');
        plantStatusText.textContent = "Your plant is thirsty!";
    } else if (percent < 50) {
        plantVisual.classList.add('wilted');
        plantIcon.classList.add('fa-leaf');
        plantStatusText.textContent = "Getting water, slowly growing...";
        plantVisual.style.background = '#fcf3cf';
        plantVisual.style.color = '#f1c40f';
    } else if (percent < 100) {
        plantVisual.classList.add('growing');
        plantIcon.classList.add('fa-tree');
        plantStatusText.textContent = "Looking healthy and growing!";
    } else {
        plantVisual.classList.add('blooming');
        plantIcon.classList.add('fa-tree');
        // Add a bloom icon or star
        plantStatusText.textContent = "Goal reached! Plant is blooming! 🌟";
    }
}

function updateUI() {
    const current = Math.round(appState.hydration.currentAmount);
    const goal = appState.user.goal;
    
    currentAmountEl.textContent = current;
    dailyGoalTextEl.textContent = goal;
    const percent = Math.round((current / goal) * 100);
    
    setProgress(percent);
    updatePlant(percent);
    
    streakDaysEl.textContent = appState.hydration.streak;
}

// Notification Helper (Simple modal for v1)
function notifyUser(msg) {
    // A simplistic notification, could use Toast components for better UX later
    alert(msg);
}

// Run init
init();
