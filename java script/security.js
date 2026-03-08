class SecurityPage {
    constructor() {
        this.securityData = {};
        this.init();
    }

    init() {
        this.loadSecurityData();
        this.setupSecurityModes();
        this.startActivityFeed();
    }

    loadSecurityData() {
        this.securityData = {
            cameras: 4,
            doorsLocked: true,
            alerts: 0
        };
        this.updateSecurityDisplay();
    }

    setupSecurityModes() {
        document.querySelectorAll('.security-mode-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.security-mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            };
        });
    }

    updateSecurityDisplay() {
        document.getElementById('cameraCount').textContent = this.securityData.cameras;
        document.getElementById('doorStatus').textContent = this.securityData.doorsLocked ? 'Locked' : 'Unlocked';
        document.getElementById('alertCount').textContent = this.securityData.alerts;
        document.getElementById('securityStats').textContent = 'All systems secure';
    }

    startActivityFeed() {
        const activities = [
            { icon: 'safe', message: 'Front door locked', time: '2 min ago' },
            { icon: 'warning', message: 'Motion detected - Backyard', time: '15 min ago' }
        ];
        
        let index = 0;
        setInterval(() => {
            const activityList = document.getElementById('activityList');
            if (activityList) {
                const newActivity = activities[index % activities.length];
                const activityItem = document.createElement('div');
                activityItem.className = 'activity-item';
                activityItem.innerHTML = `
                    <div class="activity-icon ${newActivity.icon}">✅</div>
                    <div class="activity-content">
                        <div class="activity-time">${newActivity.time}</div>
                        <div class="activity-message">${newActivity.message}</div>
                    </div>
                `;
                activityList.insertBefore(activityItem, activityList.firstChild);
                if (activityList.children.length > 5) {
                    activityList.removeChild(activityList.lastChild);
                }
                index++;
            }
        }, 10000);
    }
}

document.addEventListener('DOMContentLoaded', () => new SecurityPage());
