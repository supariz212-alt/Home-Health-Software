// Screen Navigation
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Show selected screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
    
    // Update nav active states
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('onclick') && item.getAttribute('onclick').includes(screenId)) {
            item.classList.add('active');
        }
    });
    
    // Prevent default link behavior
    event && event.preventDefault();
    return false;
}

// Facility Selection
function selectFacility(facilityName) {
    console.log('Selected facility:', facilityName);
    showScreen('dashboard');
    
    // Update facility name in dashboard
    const facilityNameElements = document.querySelectorAll('.facility-name, .selected-facility');
    facilityNameElements.forEach(el => {
        if (el.classList.contains('selected-facility') || el.classList.contains('facility-name')) {
            el.textContent = facilityName;
        }
    });
}

// Facility Search
document.addEventListener('DOMContentLoaded', function() {
    const facilitySearch = document.getElementById('facility-search');
    if (facilitySearch) {
        facilitySearch.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const facilityCards = document.querySelectorAll('.facility-card');
            
            facilityCards.forEach(card => {
                const facilityName = card.querySelector('h3').textContent.toLowerCase();
                if (facilityName.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Resident card selection
    const residentCards = document.querySelectorAll('.resident-card');
    residentCards.forEach(card => {
        card.addEventListener('click', function() {
            residentCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Add click handlers for nav items
    const navItems = document.querySelectorAll('.nav-item:not([onclick])');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Filter resident input
    const filterInput = document.querySelector('.filter-input');
    if (filterInput) {
        filterInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const residentCards = document.querySelectorAll('.resident-card');
            
            residentCards.forEach(card => {
                const residentName = card.querySelector('.resident-name').textContent.toLowerCase();
                if (residentName.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Date input default value
    const dateInputs = document.querySelectorAll('.date-input');
    dateInputs.forEach(input => {
        if (!input.value) {
            const today = new Date().toISOString().split('T')[0];
            input.value = today;
        }
    });
});

// ADL Tracker form submission
function saveADLTracker() {
    alert('ADL Tracker data saved successfully!');
    // In a real application, this would send data to the backend
}

// Export data function (for demo purposes)
function exportReport() {
    alert('Report exported successfully!');
}

// Prevent default for href="#" links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') === '#') {
        e.preventDefault();
    }
});
