const afterlifeLibrary = [
    { title: "The Art of the Rattle", author: "Marley's Ghost", genre: "Manual" },
    { title: "To Be or Not to Be: A Post-Mortem Analysis", author: "Hamlet's Father", genre: "Philosophy" },
    { title: "Cold Spots and Hot Takes", author: "The Poltergeist", genre: "Opinion" },
    { title: "1001 Places to Moan Before You Fade", author: "Anonymous Banshee", genre: "Travel" }
];

let unfinishedBusiness = JSON.parse(localStorage.getItem('spectral_tasks')) || [
    { id: 1, task: "Terrify the distant cousin who inherited the estate", status: "Pending" },
    { id: 2, task: "Find the hidden key behind the loose floorboard", status: "In Progress" }
];

document.addEventListener('DOMContentLoaded', () => {
    initApp();
    initHauntingEffects();
});

function initApp() {
    const navItems = document.querySelectorAll('.nav-link');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = e.target.getAttribute('data-view');
            switchView(view);
        });
    });

    renderTasks();
    renderLibrary();
    setupFormListeners();
}

function switchView(viewId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === viewId) {
            section.classList.add('active');
        }
    });
}

function renderTasks() {
    const taskList = document.getElementById('task-list');
    if (!taskList) return;

    taskList.innerHTML = '';
    unfinishedBusiness.forEach(item => {
        const li = document.createElement('li');
        li.className = 'spectral-item';
        li.innerHTML = `
            <span>${item.task} - <em>${item.status}</em></span>
            <button onclick="resolveTask(${item.id})">Resolve</button>
        `;
        taskList.appendChild(li);
    });
}

function renderLibrary() {
    const libraryGrid = document.getElementById('library-grid');
    if (!libraryGrid) return;

    libraryGrid.innerHTML = '';
    afterlifeLibrary.forEach(book => {
        const div = document.createElement('div');
        div.className = 'book-card';
        div.innerHTML = `
            <h3>${book.title}</h3>
            <p>By ${book.author}</p>
            <span class="genre-tag">${book.genre}</span>
        `;
        libraryGrid.appendChild(div);
    });
}

function setupFormListeners() {
    const taskForm = document.getElementById('business-form');
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('task-input');
            const newTask = {
                id: Date.now(),
                task: input.value,
                status: "Pending"
            };
            unfinishedBusiness.push(newTask);
            localStorage.setItem('spectral_tasks', JSON.stringify(unfinishedBusiness));
            input.value = '';
            renderTasks();
        });
    }
}

window.resolveTask = function(id) {
    unfinishedBusiness = unfinishedBusiness.filter(t => t.id !== id);
    localStorage.setItem('spectral_tasks', JSON.stringify(unfinishedBusiness));
    renderTasks();
    triggerEtherealFlash();
};

function initHauntingEffects() {
    document.addEventListener('mousemove', (e) => {
        const ectoplasm = document.getElementById('ectoplasm-trail');
        if (ectoplasm) {
            ectoplasm.style.left = e.pageX + 'px';
            ectoplasm.style.top = e.pageY + 'px';
        }
    });

    setInterval(() => {
        const flickerElement = document.querySelector('.flicker-text');
        if (flickerElement) {
            flickerElement.style.opacity = Math.random() > 0.9 ? '0.5' : '1';
        }
    }, 100);
}

function triggerEtherealFlash() {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    overlay.style.pointerEvents = 'none';
    overlay.style.zIndex = '9999';
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.transition = 'opacity 1s ease-out';
        overlay.style.opacity = '0';
        setTimeout(() => document.body.removeChild(overlay), 1000);
    }, 50);
}

const hauntingTips = [
    "Drafts are excellent for moving light curtains.",
    "The 3:00 AM window is peak manifestation time.",
    "Silverware drawers make the best percussion instruments.",
    "A cold spot is worth a thousand whispers."
];

function getRandomTip() {
    const tipBox = document.getElementById('haunting-tip');
    if (tipBox) {
        const randomIndex = Math.floor(Math.random() * hauntingTips.length);
        tipBox.innerText = hauntingTips[randomIndex];
    }
}

// Memory logging logic
function saveMemoir() {
    const text = document.getElementById('memoir-editor').value;
    const timestamp = new Date().toLocaleDateString();
    let memoirs = JSON.parse(localStorage.getItem('spectral_memoirs')) || [];
    memoirs.push({ date: timestamp, content: text });
    localStorage.setItem('spectral_memoirs', JSON.stringify(memoirs));
    alert("Memoir anchored to the mortal realm.");
}

// Exposed for the Haunt Planner interaction
window.planHaunt = function() {
    const locations = ['The Attic', 'The Master Bedroom', 'The Cellar', 'The Grand Hall'];
    const actions = ['Moaning', 'Object Manipulation', 'Temperature Drop', 'Mirror Writing'];
    const loc = locations[Math.floor(Math.random() * locations.length)];
    const act = actions[Math.floor(Math.random() * actions.length)];
    
    const result = document.getElementById('haunt-result');
    if (result) {
        result.innerText = `Recommended strategy: ${act} in ${loc} at midnight.`;
        result.style.fontStyle = 'italic';
        result.style.color = '#a0aec0';
    }
};