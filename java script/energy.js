createPerfectCharts() {
    // FIXED PERFECT SIZES
    const usageCanvas = document.getElementById('usageChart');
    const deviceCanvas = document.getElementById('deviceChart');
    
    if (usageCanvas) {
        usageCanvas.style.width = '100%';
        usageCanvas.style.height = '280px';
        usageCanvas.parentElement.style.height = '280px';
    }
    
    if (deviceCanvas) {
        deviceCanvas.style.width = '100%';
        deviceCanvas.style.height = '300px';
        deviceCanvas.parentElement.style.height = '300px';
    }

    // Load Chart.js
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
    script.onload = () => {
        this.createUsageChart();
        this.createDeviceChart();
    };
    document.head.appendChild(script);
}
