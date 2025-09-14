// HMPI Smart Water Monitor - JavaScript (Fixed Navigation Version)

// Application Data
const pollutionData = {
  "patna": {
    "state": "Bihar", 
    "district": "Patna", 
    "arsenic": 0.05, 
    "lead": 0.02, 
    "cadmium": 0.008, 
    "chromium": 0.03, 
    "risk": "high",
    "details": "Arsenic and lead levels in Patna are concerning. Immediate filtration required."
  },
  "kolkata": {
    "state": "West Bengal", 
    "district": "Kolkata", 
    "arsenic": 0.08, 
    "lead": 0.015, 
    "cadmium": 0.005, 
    "chromium": 0.025, 
    "risk": "high",
    "details": "Highest arsenic levels in Kolkata. Industrial pollution is the main cause."
  },
  "lucknow": {
    "state": "Uttar Pradesh", 
    "district": "Lucknow", 
    "arsenic": 0.03, 
    "lead": 0.01, 
    "cadmium": 0.003, 
    "chromium": 0.015, 
    "risk": "medium",
    "details": "Medium level pollution in Lucknow. Monitoring required."
  },
  "mumbai": {
    "state": "Maharashtra", 
    "district": "Mumbai", 
    "arsenic": 0.02, 
    "lead": 0.008, 
    "cadmium": 0.002, 
    "chromium": 0.01, 
    "risk": "low",
    "details": "Good water quality in Mumbai. Current levels within safe limits."
  },
  "jaipur": {
    "state": "Rajasthan", 
    "district": "Jaipur", 
    "arsenic": 0.06, 
    "lead": 0.018, 
    "cadmium": 0.007, 
    "chromium": 0.02, 
    "risk": "high",
    "details": "Groundwater pollution problem in Jaipur. Immediate improvement needed."
  }
};

let charts = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing HMPI App...');
    initializeNavigation();
    setTimeout(() => {
        initializeCharts();
    }, 500);
    initializeMapInteractions();
    initializeFormHandlers();
    startRealTimeUpdates();
    initializeTimers();
    showAlert();
    handleMobileView();
});

// Navigation System - COMPLETELY FIXED
function initializeNavigation() {
    console.log('Setting up navigation...');
    
    // Get all navigation buttons and pages
    const navButtons = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('.page');
    
    console.log('Found nav buttons:', navButtons.length);
    console.log('Found pages:', pages.length);
    
    // Remove all existing event listeners and add new ones
    navButtons.forEach((button, index) => {
        // Clone node to remove existing event listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetPage = this.getAttribute('data-page');
            console.log('Navigation clicked:', targetPage);
            
            if (!targetPage) {
                console.error('No data-page attribute found');
                return;
            }
            
            // Update active nav button
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
                page.style.display = 'none';
            });
            
            // Show target page
            const targetElement = document.getElementById(targetPage);
            if (targetElement) {
                targetElement.classList.add('active');
                targetElement.style.display = 'block';
                console.log('Showing page:', targetPage);
                
                // Reinitialize charts if needed
                if (targetPage === 'predictions' && !charts.accuracyChart) {
                    setTimeout(initializeAccuracyChart, 100);
                }
            } else {
                console.error('Target page not found:', targetPage);
            }
        });
        
        console.log('Added event listener to button:', index);
    });
    
    // Ensure dashboard is visible by default
    const dashboardPage = document.getElementById('dashboard');
    if (dashboardPage) {
        dashboardPage.classList.add('active');
        dashboardPage.style.display = 'block';
    }
}

// Initialize Charts
function initializeCharts() {
    console.log('Initializing charts...');
    initializeTrendChart();
    initializeAccuracyChart();
}

function initializeTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) {
        console.log('Trend chart canvas not found');
        return;
    }

    try {
        charts.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Sept 5', 'Sept 6', 'Sept 7', 'Sept 8', 'Sept 9', 'Sept 10', 'Sept 11'],
                datasets: [
                    {
                        label: 'Arsenic (mg/L)',
                        data: [0.04, 0.045, 0.048, 0.052, 0.049, 0.051, 0.05],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Lead (mg/L)',
                        data: [0.018, 0.019, 0.021, 0.020, 0.022, 0.021, 0.02],
                        borderColor: '#FFC185',
                        backgroundColor: 'rgba(255, 193, 133, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Cadmium (mg/L)',
                        data: [0.006, 0.007, 0.008, 0.009, 0.008, 0.007, 0.008],
                        borderColor: '#B4413C',
                        backgroundColor: 'rgba(180, 65, 60, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Concentration (mg/L)'
                        }
                    }
                }
            }
        });
        console.log('Trend chart initialized');
    } catch (error) {
        console.error('Error initializing trend chart:', error);
    }
}

function initializeAccuracyChart() {
    const ctx = document.getElementById('accuracyChart');
    if (!ctx) {
        console.log('Accuracy chart canvas not found');
        return;
    }

    try {
        charts.accuracyChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Accurate Predictions', 'Incorrect Predictions'],
                datasets: [{
                    data: [92, 8],
                    backgroundColor: ['#1FB8CD', '#ECEBD5'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
        console.log('Accuracy chart initialized');
    } catch (error) {
        console.error('Error initializing accuracy chart:', error);
    }
}

// Map Interactions - COMPLETELY FIXED
function initializeMapInteractions() {
    console.log('Setting up map interactions...');
    
    const markers = document.querySelectorAll('.map-marker');
    console.log('Found map markers:', markers.length);
    
    markers.forEach((marker, index) => {
        // Remove existing listeners by cloning
        const newMarker = marker.cloneNode(true);
        marker.parentNode.replaceChild(newMarker, marker);
        
        newMarker.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const location = this.getAttribute('data-location');
            console.log('Map marker clicked:', location);
            showLocationDetails(location);
        });
        
        console.log('Added click listener to marker:', index, newMarker.getAttribute('data-location'));
    });
}

function showLocationDetails(location) {
    console.log('Showing details for:', location);
    
    const data = pollutionData[location];
    if (!data) {
        console.error('No data found for location:', location);
        return;
    }

    const modal = document.getElementById('locationModal');
    const title = document.getElementById('locationTitle');
    const details = document.getElementById('locationDetails');

    if (!modal || !title || !details) {
        console.error('Modal elements not found');
        return;
    }

    title.textContent = `${data.district}, ${data.state}`;
    
    details.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--color-primary); margin-bottom: 12px;">Pollution Levels</h4>
            <div style="display: grid; gap: 8px;">
                <div style="display: flex; justify-content: space-between; padding: 8px; background: var(--color-bg-1); border-radius: 6px;">
                    <span>Arsenic:</span>
                    <strong>${data.arsenic} mg/L</strong>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 8px; background: var(--color-bg-2); border-radius: 6px;">
                    <span>Lead:</span>
                    <strong>${data.lead} mg/L</strong>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 8px; background: var(--color-bg-3); border-radius: 6px;">
                    <span>Cadmium:</span>
                    <strong>${data.cadmium} mg/L</strong>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 8px; background: var(--color-bg-4); border-radius: 6px;">
                    <span>Chromium:</span>
                    <strong>${data.chromium} mg/L</strong>
                </div>
            </div>
        </div>
        <div>
            <h4 style="color: var(--color-primary); margin-bottom: 12px;">Risk Assessment</h4>
            <div style="padding: 12px; border-radius: 8px; margin-bottom: 12px; background: ${
                data.risk === 'high' ? 'rgba(192, 21, 47, 0.15)' : 
                data.risk === 'medium' ? 'rgba(168, 75, 47, 0.15)' : 'rgba(33, 128, 141, 0.15)'
            }; color: ${
                data.risk === 'high' ? 'var(--color-error)' : 
                data.risk === 'medium' ? 'var(--color-warning)' : 'var(--color-success)'
            }; font-weight: 600;">
                ${data.risk === 'high' ? '🚨 High Risk' : 
                  data.risk === 'medium' ? '⚠️ Medium Risk' : '✅ Safe'}
            </div>
            <p style="line-height: 1.5;">${data.details}</p>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    console.log('Modal displayed for:', location);
}

function hideLocationModal() {
    const modal = document.getElementById('locationModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        console.log('Location modal hidden');
    }
}

// Form Handlers - COMPLETELY FIXED
function initializeFormHandlers() {
    console.log('Setting up form handlers...');
    
    const reportForm = document.getElementById('reportForm');
    if (reportForm) {
        // Remove existing listener by cloning
        const newForm = reportForm.cloneNode(true);
        reportForm.parentNode.replaceChild(newForm, reportForm);
        
        newForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted');
            handleReportSubmission();
        });
        console.log('Form handler added');
    } else {
        console.log('Report form not found');
    }
}

function handleReportSubmission() {
    const locationSelect = document.getElementById('locationSelect');
    const issueTypeSelect = document.getElementById('issueType');
    const descriptionTextarea = document.querySelector('#reportForm textarea.form-control');
    
    if (!locationSelect || !issueTypeSelect) {
        console.error('Form elements not found');
        return;
    }
    
    const location = locationSelect.value;
    const issueType = issueTypeSelect.value;
    const description = descriptionTextarea ? descriptionTextarea.value : '';
    
    console.log('Form data:', { location, issueType, description });
    
    if (!location || !issueType) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Show loading state
    const submitButton = document.querySelector('#reportForm .btn--primary[type="submit"]');
    if (submitButton) {
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        
        // Simulate form submission delay
        setTimeout(() => {
            showSuccessModal();
            
            // Reset form
            const form = document.getElementById('reportForm');
            if (form) {
                form.reset();
            }
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Add new report to the feed
            addNewReportToFeed(location, issueType, description);
        }, 1500);
    }
}

function addNewReportToFeed(location, issueType, description) {
    const reportsFeed = document.querySelector('.reports-feed');
    if (!reportsFeed) return;
    
    const locationNames = {
        'patna': 'Patna, Bihar',
        'kolkata': 'Kolkata, West Bengal',
        'lucknow': 'Lucknow, Uttar Pradesh',
        'mumbai': 'Mumbai, Maharashtra',
        'jaipur': 'Jaipur, Rajasthan'
    };
    
    const issueNames = {
        'color': 'Water color changed',
        'taste': 'Strange metallic taste',
        'odor': 'Strong chemical odor',
        'foam': 'Foam formation'
    };
    
    const newReport = document.createElement('div');
    newReport.className = 'report-item';
    newReport.innerHTML = `
        <div class="report-header">
            <strong>New User</strong>
            <span class="report-date">Now</span>
        </div>
        <div class="report-content">${issueNames[issueType] || issueType}</div>
        <div class="report-location">${locationNames[location] || location}</div>
    `;
    
    // Add to top of feed
    reportsFeed.insertBefore(newReport, reportsFeed.firstChild);
    
    // Highlight new report
    newReport.style.background = 'var(--color-bg-1)';
    setTimeout(() => {
        newReport.style.background = '';
    }, 3000);
    
    console.log('New report added to feed');
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        console.log('Success modal shown');
    }
}

function hideModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        console.log('Success modal hidden');
    }
}

// Real-time Updates
function startRealTimeUpdates() {
    console.log('Starting real-time updates...');
    // Update pollution values every 5 seconds
    setInterval(updatePollutionValues, 5000);
    
    // Update timestamps
    setInterval(updateTimestamps, 60000);
}

function updatePollutionValues() {
    const arsenicEl = document.getElementById('arsenicValue');
    const leadEl = document.getElementById('leadValue');
    const cadmiumEl = document.getElementById('cadmiumValue');
    const chromiumEl = document.getElementById('chromiumValue');
    
    if (arsenicEl) {
        // Add small random variations to simulate real-time data
        const baseArsenic = 0.05;
        const variation = (Math.random() - 0.5) * 0.005;
        arsenicEl.textContent = (baseArsenic + variation).toFixed(3);
        arsenicEl.classList.add('loading');
        setTimeout(() => arsenicEl.classList.remove('loading'), 500);
    }
    
    if (leadEl) {
        const baseLead = 0.02;
        const variation = (Math.random() - 0.5) * 0.003;
        leadEl.textContent = (baseLead + variation).toFixed(3);
        leadEl.classList.add('loading');
        setTimeout(() => leadEl.classList.remove('loading'), 500);
    }
    
    if (cadmiumEl) {
        const baseCadmium = 0.008;
        const variation = (Math.random() - 0.5) * 0.002;
        cadmiumEl.textContent = (baseCadmium + variation).toFixed(3);
        cadmiumEl.classList.add('loading');
        setTimeout(() => cadmiumEl.classList.remove('loading'), 500);
    }
    
    if (chromiumEl) {
        const baseChromium = 0.03;
        const variation = (Math.random() - 0.5) * 0.004;
        chromiumEl.textContent = (baseChromium + variation).toFixed(3);
        chromiumEl.classList.add('loading');
        setTimeout(() => chromiumEl.classList.remove('loading'), 500);
    }
}

function updateTimestamps() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US');
    
    // Update any timestamp elements if they exist
    const timestamps = document.querySelectorAll('.timestamp');
    timestamps.forEach(el => {
        el.textContent = timeString;
    });
}

// Timer Functions
function initializeTimers() {
    startCountdownTimer('patnaTimer', 2, 45, 30);
    startCountdownTimer('kolkataTimer', 1, 23, 15);
}

function startCountdownTimer(elementId, hours, minutes, seconds) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let totalSeconds = hours * 3600 + minutes * 60 + seconds;
    
    const timer = setInterval(() => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        
        element.textContent = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        
        totalSeconds--;
        
        if (totalSeconds < 0) {
            clearInterval(timer);
            element.textContent = '00:00:00';
            element.style.color = 'var(--color-error)';
            
            // Trigger alert when timer reaches zero
            if (elementId === 'patnaTimer') {
                showTimerAlert('Alert sent to Patna!');
            } else if (elementId === 'kolkataTimer') {
                showTimerAlert('Alert sent to Kolkata!');
            }
        }
    }, 1000);
}

function showTimerAlert(message) {
    const alertBanner = document.getElementById('alertBanner');
    const alertText = alertBanner.querySelector('.alert-text');
    
    if (alertText) {
        alertText.textContent = `⏰ ${message}`;
        alertBanner.classList.remove('hidden');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            alertBanner.classList.add('hidden');
        }, 5000);
    }
}

// Alert System
function showAlert() {
    // Show alert banner on page load
    setTimeout(() => {
        const alertBanner = document.getElementById('alertBanner');
        if (alertBanner) {
            alertBanner.classList.remove('hidden');
        }
    }, 2000);
}

function hideAlert() {
    const alertBanner = document.getElementById('alertBanner');
    if (alertBanner) {
        alertBanner.classList.add('hidden');
    }
}

// Export Functions
function exportDailyReport() {
    // Simulate file download
    const data = {
        date: new Date().toLocaleDateString('en-US'),
        locations: Object.keys(pollutionData).length,
        highRiskAreas: Object.values(pollutionData).filter(d => d.risk === 'high').length,
        averageArsenic: 0.048,
        averageLead: 0.015,
        recommendations: [
            'Immediate action required in Patna and Kolkata',
            'Increase industrial waste monitoring',
            'Launch community awareness programs'
        ]
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `HMPI-Daily-Report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// SMS Alert Function
function sendSMSAlert() {
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = 'Sending...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = 'SMS sent successfully!';
        button.style.background = 'var(--color-success)';
        
        // Update stats
        const todayCount = document.querySelector('.stat-item strong');
        if (todayCount) {
            const currentCount = parseInt(todayCount.textContent);
            todayCount.textContent = (currentCount + 1247).toString();
        }
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.background = '';
        }, 3000);
    }, 2000);
}

// Mobile responsive enhancements
function handleMobileView() {
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
        // Adjust chart heights for mobile
        const chartContainers = document.querySelectorAll('.chart-container');
        chartContainers.forEach(container => {
            container.style.height = '250px';
        });
        
        // Make modals full-screen on mobile
        const modalContents = document.querySelectorAll('.modal-content');
        modalContents.forEach(modal => {
            if (isMobile) {
                modal.style.width = '95%';
                modal.style.height = 'auto';
                modal.style.maxHeight = '90vh';
            }
        });
    }
}

// Listen for window resize
window.addEventListener('resize', handleMobileView);

// Global functions for HTML onclick handlers and event delegation
window.hideAlert = hideAlert;
window.hideModal = hideModal;
window.hideLocationModal = hideLocationModal;
window.sendSMSAlert = sendSMSAlert;
window.exportDailyReport = exportDailyReport;

// Add event listeners for buttons that might be dynamically created
document.addEventListener('click', function(e) {
    // Handle export button clicks
    if (e.target.classList.contains('btn--secondary') && e.target.textContent.includes('Download')) {
        exportDailyReport();
    }
    
    // Handle SMS button clicks
    if (e.target.textContent.includes('Send SMS')) {
        e.preventDefault();
        sendSMSAlert();
    }
    
    // Handle modal overlay clicks
    if (e.target.classList.contains('modal-overlay')) {
        if (e.target.closest('#locationModal')) {
            hideLocationModal();
        } else if (e.target.closest('#successModal')) {
            hideModal();
        }
    }
});

// Force initialization on load
window.addEventListener('load', function() {
    console.log('Window loaded, reinitializing...');
    setTimeout(() => {
        initializeNavigation();
        initializeMapInteractions();
        initializeFormHandlers();
    }, 100);
});