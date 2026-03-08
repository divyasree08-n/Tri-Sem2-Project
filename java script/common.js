// COMMON NAVIGATION - Include in ALL HTML files
class SmartHomeNav {
    constructor() {
        this.init();
    }

    init() {
        this.setupSidebar();
        this.setActivePage();
        this.backendStatus();
    }

    setupSidebar() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        const sidebarClose = document.getElementById('sidebarClose');

        if (menuToggle) menuToggle.onclick = () => sidebar.classList.add('active');
        if (sidebarClose) sidebarClose.onclick = () => sidebar.classList.remove('active');

        // NAVIGATION LINKS - FIXED!
        document.querySelectorAll('.nav-link').forEach(link => {
            link.onclick = (e) => {
                const href = link.getAttribute('href');
                if (href && href !== '#') {
                    e.preventDefault();
                    window.location.href = href;
                }
                if (sidebar) sidebar.classList.remove('active');
            };
        });

        // CLOSE ON OUTSIDE CLICK
        document.addEventListener('click', (e) => {
            if (sidebar && !sidebar.contains(e.target) && !menuToggle?.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }

    setActivePage() {
        const currentPage = window.location.pathname.split('/').pop() || 'home.html';
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    }

    backendStatus() {
        const statusBadge = document.getElementById('backendStatus');
        if (statusBadge) {
            statusBadge.textContent = 'Backend: LIVE';
            statusBadge.className = 'status-badge safe';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => new SmartHomeNav());
