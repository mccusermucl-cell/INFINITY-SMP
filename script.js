// Local Session Database
let users = {
    "Infinity_Owner": { pass: "Inf88_Owner", role: "Owner" },
    "Staff_Member": { pass: "Admin_Access_2026", role: "Admin" }
};

let currentUser = null;

// Modal Controls
function openModal() {
    document.getElementById('login-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('login-modal').style.display = 'none';
}

function switchTab(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const tabs = document.querySelectorAll('.tab-btn');

    if (type === 'login') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        tabs[1].classList.add('active');
        tabs[0].classList.remove('active');
    }
}

// Authentication Logic
function createNewAccount() {
    const user = document.getElementById('new-username').value;
    const pass = document.getElementById('new-password').value;

    if (user.length < 3) { alert("Username too short!"); return; }
    if (users[user]) { alert("User already exists!"); return; }

    users[user] = { pass: pass, role: "Player" };
    alert("Account created! Please login.");
    switchTab('login');
}

function attemptLogin() {
    const user = document.getElementById('username-input').value;
    const pass = document.getElementById('password-input').value;

    if (users[user] && users[user].pass === pass) {
        currentUser = users[user];
        
        // Update UI
        document.getElementById('display-username').innerText = user;
        document.getElementById('display-role').innerText = currentUser.role;
        document.getElementById('user-pfp').src = `https://minotar.net/armor/body/${user}/100.png`;
        
        // Show Admin Panel if applicable
        if (currentUser.role === "Owner" || currentUser.role === "Admin") {
            document.getElementById('admin-panel').style.display = 'block';
        }
        
        document.getElementById('login-nav-btn').style.display = 'none';
        closeModal();
    } else {
        alert("Invalid credentials.");
    }
}

// Admin Player Management
function showAddPlayerForm() {
    document.getElementById('add-player-form').style.display = 'block';
}

function hideAddPlayerForm() {
    document.getElementById('add-player-form').style.display = 'none';
}

function addNewPlayerToLB() {
    const name = document.getElementById('new-p-name').value;
    const points = document.getElementById('new-p-points').value;
    const region = document.getElementById('new-p-region').value;
    const tier = document.getElementById('new-p-tier').value.toUpperCase();
    
    if (!name || !points || !tier) {
        alert("Please fill in all fields");
        return;
    }

    const container = document.querySelector('.leaderboard-container');
    // Using length to calculate rank (compensating for the header)
    const currentRank = document.querySelectorAll('.player-row').length;

    const newRow = document.createElement('div');
    newRow.className = 'player-row';
    newRow.innerHTML = `
        <div class="rank-num">${currentRank}.</div>
        <div class="avatar-box">
            <img src="https://minotar.net/armor/body/${name}/100.png">
        </div>
        <div class="player-info">
            <span class="p-name">${name}</span>
            <span class="p-points"><i class="fas fa-gem"></i> Combat Ace (${points} points)</span>
        </div>
        <div class="region-tag ${region}">${region.toUpperCase()}</div>
        <div class="tier-badges">
            <div class="tier-icon sword ${tier.toLowerCase()}">${tier}</div>
            <div class="tier-icon pot lt2">-</div>
            <div class="tier-icon uhc lt2">-</div>
            <div class="tier-icon axe lt2">-</div>
        </div>
    `;

    container.appendChild(newRow);
    hideAddPlayerForm();
    
    // Reset inputs
    document.getElementById('new-p-name').value = '';
    document.getElementById('new-p-points').value = '';
    
    alert(`${name} has been added to the Infinity SMP Tier List!`);
}

function logout() {
    location.reload();
}