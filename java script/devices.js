class DevicesPage {

    constructor() {
        this.devices = [];

        this.quickDevices = [
            { id: 'ac', name: 'Air Conditioner', status: 'OFF', type: 'ac', icon: '❄️' },
            { id: 'fridge', name: 'Fridge', status: 'ON', type: 'fridge', icon: '🧊' },
            { id: 'tv', name: 'Television', status: 'OFF', type: 'tv', icon: '📺' },
            { id: 'fan', name: 'Fan', status: 'OFF', type: 'fan', icon: '🌀' },
            { id: 'curtains', name: 'Curtains', status: 'CLOSED', type: 'curtains', icon: '🎚️' }
        ];

        this.init();
    }

    init() {
        this.loadDevices();
        this.setupEvents();
        this.setupQuickControls();
        this.updateBackendStatus();

        this.quickDevices.forEach(device => {
            this.updateQuickDeviceUI(device.id);
        });
    }

    /* =========================
       LOAD DEVICES FROM BACKEND
    ========================= */

    loadDevices() {

        fetch("http://localhost:8080/api/devices")
        .then(res => res.json())
        .then(data => {

            this.devices = data;

            this.renderDevices();

            this.updateDeviceCount();

            document.getElementById("backendStatus").textContent = "Backend: LIVE";

        })
        .catch(() => {
            document.getElementById("backendStatus").textContent = "Backend: Offline";
        });

    }

    /* =========================
       EVENTS
    ========================= */

    setupEvents() {

        document.getElementById('addDeviceBtn').onclick = () => this.showAddModal();

        document.getElementById('roomFilter').onchange = (e) =>
            this.filterDevices(e.target.value, 'room');

        document.getElementById('statusFilter').onchange = (e) =>
            this.filterDevices(e.target.value, 'status');

        document.getElementById('saveDevice').onclick = () => this.addDevice();

        document.getElementById('cancelDevice').onclick = () => this.hideAddModal();

        document.getElementById('modalClose').onclick = () => this.hideAddModal();
    }

    /* =========================
       QUICK CONTROLS
    ========================= */

    setupQuickControls() {

        const quickCards = document.querySelectorAll('.quick-card');

        quickCards.forEach(card => {

            const deviceId = card.getAttribute('data-device');

            const toggleBtn = card.querySelector('.quick-toggle');

            toggleBtn.addEventListener('click', () => {
                this.toggleQuickDevice(deviceId);
            });

        });
    }

    toggleQuickDevice(deviceId) {

        const device = this.quickDevices.find(d => d.id === deviceId);

        if (!device) return;

        if (deviceId === 'curtains') {
            device.status = device.status === 'CLOSED' ? 'OPEN' : 'CLOSED';
        } else {
            device.status = device.status === 'OFF' ? 'ON' : 'OFF';
        }

        this.updateQuickDeviceUI(deviceId);

        this.showToast(`${device.name} turned ${device.status}`);
    }

    updateQuickDeviceUI(deviceId) {

        const device = this.quickDevices.find(d => d.id === deviceId);

        const statusEl = document.getElementById(deviceId + 'Status');

        if (!statusEl || !device) return;

        statusEl.textContent = device.status;

        statusEl.className = "quick-status " + device.status.toLowerCase();
    }

    /* =========================
       RENDER DEVICES GRID
    ========================= */

    renderDevices(filteredDevices = this.devices) {

        const container = document.getElementById('devicesGrid');

        if (!container) return;

        if (filteredDevices.length === 0) {

            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📱</div>
                    <h3>No Devices Found</h3>
                    <p>Try adjusting your filters or add a new device</p>
                </div>
            `;

            return;
        }

        container.innerHTML = filteredDevices.map(device => `

            <div class="device-card" data-id="${device.id}">

                <span class="device-icon">${this.getDeviceIcon(device.type)}</span>

                <h3 class="device-name">${device.name}</h3>

                <div class="device-status ${device.status}">
                    ${device.status.toUpperCase()}
                </div>

                <div class="device-room">${device.room}</div>

            </div>

        `).join('');
    }

    getDeviceIcon(type) {

        const icons = {
            light: '💡',
            fan: '🌀',
            ac: '❄️',
            camera: '📹',
            tv: '📺',
            fridge: '🧊',
            curtains: '🎚️'
        };

        return icons[type] || '🔌';
    }

    /* =========================
       DEVICE COUNT
    ========================= */

    updateDeviceCount() {

       const onlineCount = this.devices.filter(d => 
    d.status.toLowerCase() === 'active'
).length;

        document.getElementById('deviceCount').textContent =
            `${onlineCount} of ${this.devices.length} active`;
    }

    /* =========================
       FILTER DEVICES
    ========================= */

   filterDevices(value, type) {

    if (!value) {
        this.renderDevices(this.devices);
        return;
    }

    let filtered = [...this.devices];

    if (type === "room") {
        filtered = filtered.filter(d => d.room === value);
    }

    if (type === "status") {
        filtered = filtered.filter(d =>
            d.status.toLowerCase() === value.toLowerCase()
        );
    }

    this.renderDevices(filtered);
}

    /* =========================
       MODAL
    ========================= */

    showAddModal() {

    const modal = document.getElementById('addDeviceModal');

    if(modal){
        modal.classList.add('active');
    }

}

   hideAddModal() {

    const modal = document.getElementById('addDeviceModal');

    if(modal){
        modal.classList.remove('active');
    }

}

    /* =========================
       ADD DEVICE (BACKEND)
    ========================= */

    addDevice() {

        const name = document.getElementById('deviceName').value;

        const type = document.getElementById('deviceType').value;

        const room = document.getElementById('deviceRoom').value;

        if (name && room) {

            fetch("http://localhost:8080/api/devices/add", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    type: type,
                    room: room
                })

            })
            .then(() => {

                this.hideAddModal();

                this.clearForm();

                this.loadDevices();

                this.showToast(`"${name}" added successfully!`);

            });

        } else {

            this.showToast('Please fill name and room', 'error');

        }
    }

    clearForm() {

        document.getElementById('deviceName').value = '';

        document.getElementById('deviceType').value = 'light';

        document.getElementById('deviceRoom').value = '';
    }

    /* =========================
       TOAST
    ========================= */

    showToast(message, type = 'success') {

        const toast = document.createElement('div');

        toast.className = `toast toast-${type}`;

        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);

        setTimeout(() => {

            toast.classList.remove('show');

            setTimeout(() => toast.remove(), 300);

        }, 3000);
    }

}

document.addEventListener('DOMContentLoaded', () => new DevicesPage());