class SettingsPage {

    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {

        // Profile save
        const saveProfileBtn = document.getElementById('saveProfile');
        if (saveProfileBtn) {
            saveProfileBtn.onclick = () => this.saveProfile();
        }

        // System settings
        const saveSystemBtn = document.getElementById('saveSystem');
        if (saveSystemBtn) {
            saveSystemBtn.onclick = () => this.saveSystemSettings();
        }

        // Toggle switches
        document.querySelectorAll('.toggle-switch input').forEach(toggle => {
            toggle.onchange = () => this.showToast('Setting updated!');
        });

        // Integrations
        document.querySelectorAll('.btn-outline').forEach(btn => {
            btn.onclick = () => {
                this.showToast('Connected!');
                btn.textContent = 'Connected ✓';
                btn.style.background = '#10b981';
                btn.style.color = '#fff';
            };
        });

        // Backup
        const backupBtn = document.getElementById('backupData');
        if (backupBtn) {
            backupBtn.onclick = () => this.showToast('Backup downloaded!');
        }

        // Factory reset
        const resetBtn = document.getElementById('factoryReset');
        if (resetBtn) {
            resetBtn.onclick = () => {
                if (confirm('Reset all settings?')) {
                    this.showToast('Factory reset complete!');
                }
            };
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.onclick = () => this.logout();
        }

    }

    saveProfile() {
        this.showToast('Profile saved successfully!');
    }

    saveSystemSettings() {
        this.showToast('Settings saved!');
    }

    logout() {

        if (confirm("Are you sure you want to logout?")) {

            this.showToast("Logging out...");

            setTimeout(() => {
                window.location.href = "../html/login.html";
            }, 1200);

        }

    }

    showToast(message) {

        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);

    }

}

document.addEventListener('DOMContentLoaded', () => new SettingsPage());