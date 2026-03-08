class HomeDashboard {
    constructor() {
        this.devices = [];
        this.init();
    }

    init() {
        this.loadData();
        this.setupControls();
        this.startUpdates();
    }

    loadData() {

    fetch("http://localhost:8080/api/devices")
    .then(res => res.json())
    .then(data => {
        this.devices = data;
        this.updateStats();
        this.renderDevices();
        document.getElementById("backendStatus").textContent = "Backend: Connected";
        document.getElementById("backendStatus").classList.add("safe");
    });

}
    setupControls() {
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.onclick = () => this.handleQuickControl(btn.dataset.action);
        });
    }

    updateStats() {
        document.getElementById('activeDevices').textContent = this.devices.filter(d => d.status === 'ON').length;
        document.getElementById('energyUsage').textContent = '2.7 kWh';
        document.getElementById('securityStatus').textContent = 'SAFE';
        document.getElementById('activeScenes').textContent = '2';
    }

    renderDevices() {
        const container = document.getElementById('liveDevices');
        container.innerHTML = this.devices.map(device => `
            <div class="live-device">
                <div class="live-device-icon">${this.getDeviceIcon(device.type)}</div>
                <div class="live-device-info">
                    <h4>${device.name}</h4>
                    <p>${device.room}</p>
                </div>
                <span class="live-device-status ${device.status.toLowerCase()}">${device.status}</span>
            </div>
        `).join('');
    }

    getDeviceIcon(type) {
        const icons = { light: '💡', fan: '🌀', ac: '❄️', camera: '📹', tv: '📺' };
        return icons[type] || '🔌';
    }

   handleQuickControl(action) {

    if(action === "all-on"){

        fetch("http://localhost:8080/api/devices/all-on",{
            method:"POST"
        })
        .then(res=>res.json())
        .then(data=>{
            this.devices = data;
            this.updateStats();
            this.renderDevices();
            this.showToast("All devices ON!");
        })

    }

    if(action === "all-off"){

        fetch("http://localhost:8080/api/devices/all-off",{
            method:"POST"
        })
        .then(res=>res.json())
        .then(data=>{
            this.devices = data;
            this.updateStats();
            this.renderDevices();
            this.showToast("All devices OFF!");
        })

    }

}

    startUpdates() {
        setInterval(() => {
            const energy = parseFloat(document.getElementById('energyUsage').textContent);
            document.getElementById('energyUsage').textContent = (energy + 0.1).toFixed(1) + ' kWh';
        }, 5000);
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

document.addEventListener('DOMContentLoaded', () => new HomeDashboard());
