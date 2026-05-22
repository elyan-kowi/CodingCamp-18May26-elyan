// ==========================================
// 1. INITIALIZATION & DOM ELEMENTS
// ==========================================

// Datetime Elements
const greetingTextEl = document.getElementById('greeting-text');
const usernameInput  = document.getElementById('username-input');
const clockEl        = document.getElementById('digital-clock');
const dateEl         = document.getElementById('date-display');

// Timer Elements
const timerDisplayEl  = document.getElementById('timer-display');
const timerRingEl     = document.getElementById('timer-ring-progress');
const btnStart        = document.getElementById('btn-start');
const btnStop         = document.getElementById('btn-stop');
const btnReset        = document.getElementById('btn-reset');
const presetButtons   = document.querySelectorAll('.btn-preset');

// To-Do Elements
const todoForm   = document.getElementById('todo-form');
const todoInput  = document.getElementById('todo-input');
const todoError  = document.getElementById('todo-error');
const todoListEl = document.getElementById('todo-list');

// Quick Links Elements
const linkForm         = document.getElementById('link-form');
const linkNameInput    = document.getElementById('link-name');
const linkUrlInput     = document.getElementById('link-url');
const linksContainerEl = document.getElementById('links-container');

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');

// Application State
let todos            = JSON.parse(localStorage.getItem('dashboard_todos'))  || [];
let quickLinks       = JSON.parse(localStorage.getItem('dashboard_links'))  || [];
let currentUsername  = localStorage.getItem('dashboard_username')           || 'Productive User';
let selectedDuration = parseInt(localStorage.getItem('dashboard_timer_duration')) || 25;

// Populate name input on load
usernameInput.value = currentUsername;


// ==========================================
// 2. THEME (DARK MODE)
// ==========================================

function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    themeToggle.querySelector('.toggle-icon').textContent  = isDark ? '☀️' : '🌙';
    themeToggle.querySelector('.toggle-label').textContent = isDark ? 'Light' : 'Dark';
}

// Load saved preference
const savedDark = localStorage.getItem('dashboard_dark') === 'true';
applyTheme(savedDark);

themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    localStorage.setItem('dashboard_dark', isDark);
    applyTheme(isDark);
});


// ==========================================
// 3. CLOCK & GREETING SYSTEM
// ==========================================

/**
 * Returns the appropriate greeting string for a given hour (0–23).
 * Exposed on window so tests.js can call window.getGreeting(hour).
 * @param {number} hour - Hour in 24-hour format (0–23)
 * @returns {string}
 */
window.getGreeting = function getGreeting(hour) {
    if (hour >= 5  && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 18) return 'Good Afternoon';
    if (hour >= 18 && hour < 21) return 'Good Evening';
    return 'Good Night';
};

function updateClockAndGreeting() {
    const now = new Date();

    // Time
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s}`;

    // Date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-US', dateOptions);

    // Greeting with username
    const name = localStorage.getItem('dashboard_username') || 'Productive User';
    greetingTextEl.textContent = `${window.getGreeting(now.getHours())}, ${name}!`;
}

// Save username on change and refresh greeting immediately
usernameInput.addEventListener('input', () => {
    const name = usernameInput.value.trim() || 'Productive User';
    localStorage.setItem('dashboard_username', name);
    updateClockAndGreeting();
});

setInterval(updateClockAndGreeting, 1000);
updateClockAndGreeting();


// ==========================================
// 4. FOCUS TIMER MODULE
// ==========================================
let countdownInterval = null;
let totalSeconds      = selectedDuration * 60;

// SVG ring setup
const RING_RADIUS      = 68;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS; // ≈ 427.26
timerRingEl.style.strokeDasharray  = RING_CIRCUMFERENCE;
timerRingEl.style.strokeDashoffset = 0;

function updateTimerDisplay() {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    timerDisplayEl.textContent = `${mins}:${secs}`;
    updateRing();
}

function updateRing() {
    const totalDuration = selectedDuration * 60;
    const fraction      = totalSeconds / totalDuration;          // 1 → full, 0 → empty
    const offset        = RING_CIRCUMFERENCE * (1 - fraction);
    timerRingEl.style.strokeDashoffset = offset;

    // Colour shift: green → orange → red as time runs out
    if (fraction > 0.5) {
        timerRingEl.style.stroke = 'var(--accent)';
    } else if (fraction > 0.2) {
        timerRingEl.style.stroke = 'var(--warning)';
    } else {
        timerRingEl.style.stroke = 'var(--danger)';
    }
}

// Mark the saved preset as active on load
presetButtons.forEach(button => {
    if (parseInt(button.dataset.minutes) === selectedDuration) {
        presetButtons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');
    }

    button.addEventListener('click', () => {
        if (countdownInterval !== null) {
            alert('Please stop or reset the timer before changing the duration.');
            return;
        }
        presetButtons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');

        selectedDuration = parseInt(button.dataset.minutes);
        localStorage.setItem('dashboard_timer_duration', selectedDuration);

        totalSeconds = selectedDuration * 60;
        updateTimerDisplay();
    });
});

btnStart.addEventListener('click', () => {
    if (countdownInterval !== null) return;

    btnStart.disabled = true;
    btnStop.disabled  = false;
    presetButtons.forEach(b => b.disabled = true);

    countdownInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(countdownInterval);
            countdownInterval = null;
            alert('Focus session complete! Time to take a break.');
            resetTimer();
        }
    }, 1000);
});

function stopTimer() {
    if (countdownInterval === null) return;
    clearInterval(countdownInterval);
    countdownInterval = null;
    btnStart.disabled = false;
    btnStop.disabled  = true;
    presetButtons.forEach(b => b.disabled = false);
}
btnStop.addEventListener('click', stopTimer);

function resetTimer() {
    stopTimer();
    totalSeconds = selectedDuration * 60;
    updateTimerDisplay();
    btnStart.disabled = false;
    btnStop.disabled  = true;
}
btnReset.addEventListener('click', resetTimer);

updateTimerDisplay();


// ==========================================
// 5. TO-DO LIST MODULE
// ==========================================
function saveTodos() {
    localStorage.setItem('dashboard_todos', JSON.stringify(todos));
}

function renderTodos() {
    todoListEl.innerHTML = '';

    if (todos.length === 0) {
        todoListEl.innerHTML = '<li class="todo-empty">No tasks yet. Add one above!</li>';
        return;
    }

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.done ? 'done' : ''}`;

        li.innerHTML = `
            <span class="todo-check" onclick="toggleTodo(${index})" title="Toggle done" role="checkbox"
                  aria-checked="${todo.done}" aria-label="Mark '${escapeHtml(todo.text)}' as ${todo.done ? 'not done' : 'done'}">
                <span class="todo-check-icon">✓</span>
            </span>
            <span class="todo-text" onclick="toggleTodo(${index})">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="btn btn-warning btn-small" onclick="editTodo(${index})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteTodo(${index})">Delete</button>
            </div>
        `;
        todoListEl.appendChild(li);
    });
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    // Prevent duplicates (case-insensitive)
    const isDuplicate = todos.some(todo => todo.text.toLowerCase() === taskText.toLowerCase());
    if (isDuplicate) {
        todoError.textContent = '⚠ This task already exists in your list!';
        return;
    }

    todoError.textContent = '';
    todos.push({ text: taskText, done: false });
    todoInput.value = '';
    saveTodos();
    renderTodos();
});

// Clear error message when user starts typing again
todoInput.addEventListener('input', () => {
    if (todoError.textContent) todoError.textContent = '';
});

window.toggleTodo = function(index) {
    todos[index].done = !todos[index].done;
    saveTodos();
    renderTodos();
};

window.deleteTodo = function(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
};

window.editTodo = function(index) {
    const currentText = todos[index].text;
    const newText = prompt('Edit task:', currentText);

    if (newText === null || newText.trim() === '') return;

    const cleanedText = newText.trim();

    // Prevent duplicate on edit (ignore the item being edited)
    const isDuplicate = todos.some((todo, i) => i !== index && todo.text.toLowerCase() === cleanedText.toLowerCase());
    if (isDuplicate) {
        alert('A task with that name already exists.');
        return;
    }

    todos[index].text = cleanedText;
    saveTodos();
    renderTodos();
};


// ==========================================
// 6. QUICK LINKS MODULE
// ==========================================
function saveLinks() {
    localStorage.setItem('dashboard_links', JSON.stringify(quickLinks));
}

function renderLinks() {
    linksContainerEl.innerHTML = '';

    if (quickLinks.length === 0) {
        linksContainerEl.innerHTML = '<p class="links-empty">No links saved yet.</p>';
        return;
    }

    quickLinks.forEach((link, index) => {
        const div = document.createElement('div');
        div.className = 'link-wrapper';

        div.innerHTML = `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"
               class="quick-link-btn">${escapeHtml(link.name)}</a>
            <button class="btn-delete-link" onclick="deleteLink(${index})"
                    title="Remove link" aria-label="Remove ${escapeHtml(link.name)}">×</button>
        `;
        linksContainerEl.appendChild(div);
    });
}

linkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = linkNameInput.value.trim();
    let url    = linkUrlInput.value.trim();

    if (!name || !url) return;

    // Auto-prepend https:// if missing
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
    }

    quickLinks.push({ name, url });
    linkNameInput.value = '';
    linkUrlInput.value  = '';

    saveLinks();
    renderLinks();
});

window.deleteLink = function(index) {
    quickLinks.splice(index, 1);
    saveLinks();
    renderLinks();
};


// ==========================================
// 7. UTILITY FUNCTIONS
// ==========================================

/**
 * Escapes HTML special characters to prevent XSS when inserting
 * user-provided text into innerHTML.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}


// ==========================================
// 8. APPLICATION BOOT
// ==========================================
renderTodos();
renderLinks();
