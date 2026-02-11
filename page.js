// ============================================
// CONFIGURATION
// ============================================
const config = {
    username: 'admin',
    password: 'admin123',
    currentFloor: 1,
    sensors: [
        { id: 1, name: 'Débitmètre 1', type: 'flow', unit: 'L/min', max: 100 },
        { id: 2, name: 'Température 1', type: 'temp', unit: '°C', max: 100 },
        { id: 3, name: 'Pression 1', type: 'pressure', unit: 'Bar', max: 10 },
        { id: 4, name: 'Débit Eau', type: 'water', unit: 'm³/h', max: 50 },
        { id: 5, name: 'Débitmètre 2', type: 'flow', unit: 'L/min', max: 100 },
        { id: 6, name: 'Température 2', type: 'temp', unit: '°C', max: 100 }
    ],
    refreshInterval: 5000, // 5 seconds
    autoRefresh: true
};

// ============================================
// LOGIN FUNCTIONALITY
// ============================================
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === config.username && password === config.password) {
        // Successful login
        document.getElementById('loginPage').classList.remove('active');
        document.getElementById('dashboardPages').classList.add('active');
        initDashboard();
    } else {
        // Failed login
        alert('❌ Identifiants incorrects !\n\nUtilisez:\nUsername: admin\nPassword: admin123');
    }
});

// ============================================
// LOGOUT FUNCTIONALITY
// ============================================
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        document.getElementById('dashboardPages').classList.remove('active');
        document.getElementById('loginPage').classList.add('active');
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        
        // Stop auto-refresh
        if (window.sensorInterval) clearInterval(window.sensorInterval);
        if (window.timeInterval) clearInterval(window.timeInterval);
    }
}

// ============================================
// DASHBOARD INITIALIZATION
// ============================================
function initDashboard() {
    // Initial update
    updateSensors();
    updateTimestamp();
    
    // Start auto-refresh intervals
    window.sensorInterval = setInterval(updateSensors, config.refreshInterval);
    window.timeInterval = setInterval(updateTimestamp, 1000);
    
    // Setup slider listeners
    setupSliders();
}

// ============================================
// SENSOR UPDATES
// ============================================
function updateSensors() {
    const grid = document.getElementById('sensorsGrid');
    grid.innerHTML = '';
    
    config.sensors.forEach(sensor => {
        // Generate random sensor value (simulating real data)
        const value = (Math.random() * sensor.max).toFixed(2);
        const percentage = (value / sensor.max * 100).toFixed(0);
        
        // Create sensor card
        const card = document.createElement('div');
        card.className = 'sensor-card';
        card.innerHTML = `
            <div class="sensor-header">
                <span class="sensor-name">${sensor.name}</span>
                <span class="sensor-status"></span>
            </div>
            <div class="sensor-value">${value}</div>
            <div class="sensor-unit">${sensor.unit}</div>
            <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: ${percentage}%"></div>
            </div>
            <div class="sensor-info">
                <span>Min: 0 ${sensor.unit}</span>
                <span>Max: ${sensor.max} ${sensor.unit}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// ============================================
// TIMESTAMP UPDATE
// ============================================
function updateTimestamp() {
    const now = new Date();
    const time = now.toLocaleTimeString('fr-FR');
    document.getElementById('timestamp').textContent = time;
}

// ============================================
// FLOOR SELECTION
// ============================================
function updateFloor() {
    config.currentFloor = document.getElementById('floorSelect').value;
    console.log(`Étage changé: ${config.currentFloor}`);
    updateSensors(); // Refresh sensors for new floor
}

// ============================================
// PAGE NAVIGATION
// ============================================
function showDashboardPage(page) {
    // Update tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update pages
    document.querySelectorAll('.dashboard-page').forEach(p => {
        p.style.display = 'none';
    });
    
    document.getElementById(page + 'Page').style.display = 'block';
}

// ============================================
// COMMAND EXECUTION
// ============================================
function executeCommand(cmd) {
    const messages = {
        start: '✅ Acquisition démarrée avec succès',
        pause: '⏸️ Acquisition mise en pause',
        stop: '⏹️ Système arrêté',
        reset: '🔄 ESP32 réinitialisé',
        test: '📡 Test de connexion: OK\nRS-485 opérationnel',
        save: '💾 Configuration sauvegardée',
        report: '📊 Rapport généré avec succès',
        calibrate: '🔧 Calibration en cours...'
    };
    
    // Show confirmation for critical commands
    if (cmd === 'stop' || cmd === 'reset') {
        if (!confirm(`⚠️ Êtes-vous sûr de vouloir exécuter cette commande ?\n\n${messages[cmd]}`)) {
            return;
        }
    }
    
    alert(messages[cmd] || 'Commande exécutée');
    console.log(`Commande exécutée: ${cmd}`);
    
    // Simulate command execution effects
    if (cmd === 'reset') {
        updateSensors(); // Refresh sensors after reset
    }
}

// ============================================
// SLIDER CONTROLS SETUP
// ============================================
function setupSliders() {
    // Baudrate slider
    const baudrateSlider = document.getElementById('baudrateSlider');
    const baudrateValue = document.getElementById('baudrateValue');
    
    if (baudrateSlider) {
        baudrateSlider.addEventListener('input', function(e) {
            baudrateValue.textContent = e.target.value;
            console.log(`Baudrate changé: ${e.target.value} bps`);
        });
    }
    
    // Refresh interval slider
    const refreshSlider = document.getElementById('refreshSlider');
    const refreshValue = document.getElementById('refreshValue');
    
    if (refreshSlider) {
        refreshSlider.addEventListener('input', function(e) {
            refreshValue.textContent = e.target.value;
            config.refreshInterval = e.target.value * 1000;
            
            // Restart interval with new timing
            if (window.sensorInterval) {
                clearInterval(window.sensorInterval);
                window.sensorInterval = setInterval(updateSensors, config.refreshInterval);
            }
            
            console.log(`Intervalle de rafraîchissement: ${e.target.value}s`);
        });
    }
}

// ============================================
// ESP32 COMMUNICATION (PLACEHOLDER)
// ============================================
// This section would contain actual ESP32 communication code
// For now, it's simulated with random data

async function fetchSensorData() {
    // TODO: Implement actual RS-485 Modbus RTU communication
    // Example:
    // const response = await fetch('/api/sensors');
    // const data = await response.json();
    // return data;
    
    // Simulated data for demonstration
    return config.sensors.map(sensor => ({
        id: sensor.id,
        value: (Math.random() * sensor.max).toFixed(2),
        unit: sensor.unit
    }));
}

async function sendCommand(command) {
    // TODO: Implement actual command sending to ESP32
    // Example:
    // const response = await fetch('/api/command', {
    //     method: 'POST',
    //     body: JSON.stringify({ command })
    // });
    // return response.json();
    
    console.log(`Commande envoyée à l'ESP32: ${command}`);
    return { success: true };
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatValue(value, decimals = 2) {
    return parseFloat(value).toFixed(decimals);
}

function getSensorStatus(value, max) {
    const percentage = (value / max) * 100;
    if (percentage < 20) return 'low';
    if (percentage > 80) return 'high';
    return 'normal';
}

function showNotification(message, type = 'info') {
    // TODO: Implement a better notification system
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// ============================================
// AUTO-REFRESH CONTROL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const autoRefreshToggle = document.getElementById('autoRefresh');
    
    if (autoRefreshToggle) {
        autoRefreshToggle.addEventListener('change', function() {
            config.autoRefresh = this.checked;
            
            if (this.checked) {
                window.sensorInterval = setInterval(updateSensors, config.refreshInterval);
                console.log('Auto-refresh activé');
            } else {
                if (window.sensorInterval) {
                    clearInterval(window.sensorInterval);
                    console.log('Auto-refresh désactivé');
                }
            }
        });
    }
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', function(e) {
    // Ctrl+L: Logout
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        logout();
    }
    
    // Ctrl+R: Refresh sensors
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        updateSensors();
        console.log('Capteurs actualisés manuellement');
    }
});

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', function(e) {
    console.error('Erreur détectée:', e.message);
    showNotification('Une erreur est survenue. Consultez la console.', 'error');
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🚀 Système IoT Industriel - SUJET 8', 'font-size: 20px; font-weight: bold; color: #00D9FF;');
console.log('%c📡 Interface de supervision RS-485 Modbus RTU', 'font-size: 14px; color: #8B9DC3;');
console.log('%c✅ Système initialisé avec succès', 'font-size: 12px; color: #00C853;');
console.log('\nIdentifiants de test:');
console.log('Username: admin');
console.log('Password: admin123');