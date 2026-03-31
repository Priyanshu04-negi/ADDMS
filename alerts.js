// Alerts Page JavaScript Functionality

// Filter alerts by risk level
function filterAlerts() {
    const filter = document.getElementById('riskFilter').value;
    const alerts = document.querySelectorAll('.alert-card');
    
    alerts.forEach(alert => {
        const risk = alert.getAttribute('data-risk');
        if (filter === 'all' || risk === filter) {
            alert.style.display = 'block';
            alert.style.animation = 'fadeIn 0.3s ease';
        } else {
            alert.style.display = 'none';
        }
    });
    
    updateSummaryCount();
}

// Toggle between list and grid view
function setView(viewType) {
    const container = document.getElementById('alertsContainer');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    
    toggleBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (viewType === 'grid') {
        container.classList.add('grid-view');
    } else {
        container.classList.remove('grid-view');
    }
}

// Refresh alerts (simulate real-time updates)
function refreshAlerts() {
    const refreshBtn = event.target;
    const originalText = refreshBtn.innerHTML;
    
    refreshBtn.innerHTML = `
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="animation: spin 1s linear infinite;">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
        Refreshing...
    `;
    
    refreshBtn.disabled = true;
    
    setTimeout(() => {
        refreshBtn.innerHTML = originalText;
        refreshBtn.disabled = false;
        
        // Simulate new alert
        showRefreshNotification();
        updateAlertTimes();
    }, 2000);
}

// Update alert timestamps
function updateAlertTimes() {
    const timeElements = document.querySelectorAll('.alert-time');
    timeElements.forEach(element => {
        const currentText = element.textContent;
        if (currentText.includes('min ago')) {
            const minutes = parseInt(currentText.split(' ')[0]);
            element.textContent = `${minutes + 1} min ago`;
        }
    });
}

// Show refresh notification
function showRefreshNotification() {
    const notification = document.createElement('div');
    notification.className = 'refresh-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Alerts refreshed successfully
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(16, 185, 129, 0.9);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(16, 185, 129, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Update summary count based on visible alerts
function updateSummaryCount() {
    const visibleAlerts = document.querySelectorAll('.alert-card[style="display: block"], .alert-card:not([style*="display: none"])');
    const criticalCount = Array.from(visibleAlerts).filter(alert => alert.classList.contains('critical')).length;
    const mediumCount = Array.from(visibleAlerts).filter(alert => alert.classList.contains('medium')).length;
    const lowCount = Array.from(visibleAlerts).filter(alert => alert.classList.contains('low')).length;
    
    // Update summary cards if needed
    const summaryCards = document.querySelectorAll('.summary-card');
    if (summaryCards.length >= 3) {
        summaryCards[0].querySelector('.summary-number').textContent = criticalCount;
        summaryCards[1].querySelector('.summary-number').textContent = mediumCount;
        summaryCards[2].querySelector('.summary-number').textContent = lowCount;
    }
}

// Handle alert actions
document.addEventListener('click', function(e) {
    if (e.target.textContent.includes('View Details')) {
        const alertCard = e.target.closest('.alert-card');
        const alertTitle = alertCard.querySelector('.alert-title').textContent;
        alert(`Viewing detailed information for: ${alertTitle}\n\nThis would typically open a detailed view with:\n- Full orbital parameters\n- Probability calculations\n- Mitigation recommendations\n- Historical tracking data`);
    }
    
    if (e.target.textContent.includes('Acknowledge')) {
        const alertCard = e.target.closest('.alert-card');
        alertCard.style.opacity = '0.6';
        e.target.textContent = 'Acknowledged';
        e.target.disabled = true;
        
        // Show acknowledgment notification
        showAcknowledgmentNotification();
    }
});

// Show acknowledgment notification
function showAcknowledgmentNotification() {
    const notification = document.createElement('div');
    notification.className = 'ack-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Alert acknowledged
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(59, 130, 246, 0.9);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(59, 130, 246, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// Initialize alerts page
document.addEventListener('DOMContentLoaded', function() {
    // Add initial animations
    const alertCards = document.querySelectorAll('.alert-card');
    alertCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Simulate real-time updates every 30 seconds
    setInterval(updateAlertTimes, 30000);
});