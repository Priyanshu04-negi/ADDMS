// Map Page JavaScript Functionality

let selectedObject = null;
let currentFilter = 'all';

// Sample orbital objects data
const orbitalObjects = [
    {
        id: 'ISS-001',
        name: 'International Space Station',
        type: 'satellite',
        altitude: 408,
        velocity: 7.66,
        risk: 'low',
        lastUpdate: '2 min ago'
    },
    {
        id: 'D-4851',
        name: 'Debris Fragment D-4851',
        type: 'debris',
        altitude: 412,
        velocity: 7.65,
        risk: 'critical',
        lastUpdate: '30 sec ago'
    },
    {
        id: 'GPS-IIF-12',
        name: 'GPS Block IIF-12',
        type: 'satellite',
        altitude: 20180,
        velocity: 3.87,
        risk: 'low',
        lastUpdate: '1 min ago'
    },
    {
        id: 'DC-9912',
        name: 'Debris Cluster DC-9912',
        type: 'debris',
        altitude: 785,
        velocity: 7.45,
        risk: 'medium',
        lastUpdate: '45 sec ago'
    },
    {
        id: 'S-7721',
        name: 'Starlink-7721',
        type: 'satellite',
        altitude: 550,
        velocity: 7.59,
        risk: 'low',
        lastUpdate: '1 min ago'
    },
    {
        id: 'D-3456',
        name: 'Small Debris D-3456',
        type: 'debris',
        altitude: 650,
        velocity: 7.52,
        risk: 'low',
        lastUpdate: '2 min ago'
    }
];

// Select space object
function selectObject(element) {
    // Remove previous selection
    document.querySelectorAll('.space-object').forEach(obj => {
        obj.classList.remove('selected');
    });
    
    document.querySelectorAll('.object-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection to clicked object
    element.classList.add('selected');
    
    // Get object data
    const objectId = element.getAttribute('data-id');
    const objectData = orbitalObjects.find(obj => obj.id === objectId);
    
    if (objectData) {
        selectedObject = objectData;
        updateObjectDetails(objectData);
        
        // Highlight in objects list
        const listItem = document.querySelector(`[data-object-id="${objectId}"]`);
        if (listItem) {
            listItem.classList.add('selected');
            listItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

// Update object details panel
function updateObjectDetails(obj) {
    const detailsPanel = document.getElementById('objectDetails');
    const objectIcon = document.getElementById('objectIcon');
    const objectName = document.getElementById('objectName');
    const objectId = document.getElementById('objectId');
    const objectAltitude = document.getElementById('objectAltitude');
    const objectVelocity = document.getElementById('objectVelocity');
    const objectRisk = document.getElementById('objectRisk');
    const objectUpdate = document.getElementById('objectUpdate');
    
    // Show details panel
    detailsPanel.style.display = 'block';
    
    // Update icon
    objectIcon.innerHTML = obj.type === 'satellite' ? 
        `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: var(--primary-blue);">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M3 15h2m14 0h2M7 7h10v10H7z"/>
        </svg>` :
        `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: var(--warning);">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
        </svg>`;
    
    // Update details
    objectName.textContent = obj.name;
    objectId.textContent = obj.id;
    objectAltitude.textContent = `${obj.altitude} km`;
    objectVelocity.textContent = `${obj.velocity} km/s`;
    objectUpdate.textContent = obj.lastUpdate;
    
    // Update risk badge
    objectRisk.textContent = obj.risk.toUpperCase();
    objectRisk.className = `risk-badge ${obj.risk}`;
}

// Toggle layers (placeholder)
function toggleLayers() {
    alert('Layer controls would be implemented here. Options might include:\\n\\n• Orbital debris density\\n• Satellite constellations\\n• Collision probability zones\\n• Historical trajectory data\\n• Space weather overlays');
}

// Set view mode
function setView(mode) {
    const view2d = document.getElementById('view2d');
    const view3d = document.getElementById('view3d');
    
    view2d.classList.toggle('active', mode === '2d');
    view3d.classList.toggle('active', mode === '3d');
    
    // Placeholder for view change logic
    if (mode === '2d') {
        console.log('Switching to 2D view');
        // Here you would implement 2D orbital mechanics view
    } else {
        console.log('Switching to 3D view');
        // Here you would implement 3D globe view
    }
}

// Filter objects
function filterObjects(filter) {
    currentFilter = filter;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter space objects on map
    document.querySelectorAll('.space-object').forEach(obj => {
        const objectId = obj.getAttribute('data-id');
        const objectData = orbitalObjects.find(o => o.id === objectId);
        
        if (filter === 'all' || 
            objectData.type === filter || 
            objectData.risk === filter) {
            obj.style.display = 'block';
        } else {
            obj.style.display = 'none';
        }
    });
    
    // Update objects list
    populateObjectsList();
    updateObjectCount();
}

// Search objects
function searchObjects() {
    const searchTerm = document.getElementById('objectSearch').value.toLowerCase();
    
    document.querySelectorAll('.space-object').forEach(obj => {
        const objectId = obj.getAttribute('data-id');
        const objectData = orbitalObjects.find(o => o.id === objectId);
        
        const matchesSearch = objectData.name.toLowerCase().includes(searchTerm) || 
                             objectData.id.toLowerCase().includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || 
                             objectData.type === currentFilter || 
                             objectData.risk === currentFilter;
        
        if (matchesSearch && matchesFilter) {
            obj.style.display = 'block';
        } else {
            obj.style.display = 'none';
        }
    });
    
    populateObjectsList();
    updateObjectCount();
}

// Populate objects list
function populateObjectsList() {
    const objectsList = document.getElementById('objectsList');
    const searchTerm = document.getElementById('objectSearch').value.toLowerCase();
    
    const filteredObjects = orbitalObjects.filter(obj => {
        const matchesSearch = obj.name.toLowerCase().includes(searchTerm) || 
                             obj.id.toLowerCase().includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || 
                             obj.type === currentFilter || 
                             obj.risk === currentFilter;
        return matchesSearch && matchesFilter;
    });
    
    objectsList.innerHTML = filteredObjects.map(obj => `
        <div class="object-item" data-object-id="${obj.id}" onclick="selectObjectFromList('${obj.id}')">
            <div class="object-header">
                <div class="object-type ${obj.type}">
                    ${obj.type === 'satellite' ? 
                        '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M3 15h2m14 0h2M7 7h10v10H7z"/></svg>' :
                        '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/></svg>'
                    }
                    <span class="object-id">${obj.id}</span>
                </div>
                <span class="risk-badge ${obj.risk}">${obj.risk.toUpperCase()}</span>
            </div>
            <div class="object-name">${obj.name}</div>
            <div class="object-meta">${obj.altitude} km • ${obj.lastUpdate}</div>
        </div>
    `).join('');
}

// Select object from list
function selectObjectFromList(objectId) {
    const spaceObject = document.querySelector(`[data-id="${objectId}"]`);
    if (spaceObject) {
        selectObject(spaceObject);
    }
}

// Update object count
function updateObjectCount() {
    const searchTerm = document.getElementById('objectSearch').value.toLowerCase();
    
    const count = orbitalObjects.filter(obj => {
        const matchesSearch = obj.name.toLowerCase().includes(searchTerm) || 
                             obj.id.toLowerCase().includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || 
                             obj.type === currentFilter || 
                             obj.risk === currentFilter;
        return matchesSearch && matchesFilter;
    }).length;
    
    document.getElementById('objectCount').textContent = count;
}

// Update coordinates (simulated)
function updateCoordinates() {
    const lat = (Math.random() * 180 - 90).toFixed(2);
    const lng = (Math.random() * 360 - 180).toFixed(2);
    const alt = (350 + Math.random() * 100).toFixed(0);
    
    document.getElementById('currentLat').textContent = `${lat}°`;
    document.getElementById('currentLng').textContent = `${lng}°`;
    document.getElementById('currentAlt').textContent = `${alt} km`;
}

// Initialize map page
document.addEventListener('DOMContentLoaded', function() {
    // Populate initial objects list
    populateObjectsList();
    
    // Start coordinate updates
    setInterval(updateCoordinates, 5000);
    
    // Add click handlers for space objects
    document.querySelectorAll('.space-object').forEach(obj => {
        obj.addEventListener('click', function() {
            selectObject(this);
        });
    });
    
    // Add initial animations
    const spaceObjects = document.querySelectorAll('.space-object');
    spaceObjects.forEach((obj, index) => {
        obj.style.animationDelay = `${index * 2}s`;
    });
    
    // Simulate real-time updates
    setInterval(() => {
        // Update last update times
        orbitalObjects.forEach(obj => {
            if (obj.lastUpdate.includes('sec ago')) {
                const seconds = parseInt(obj.lastUpdate.split(' ')[0]);
                obj.lastUpdate = `${seconds + 30} sec ago`;
            } else if (obj.lastUpdate.includes('min ago')) {
                const minutes = parseInt(obj.lastUpdate.split(' ')[0]);
                if (minutes < 5) {
                    obj.lastUpdate = `${minutes + 1} min ago`;
                }
            }
        });
        
        // Update selected object details if any
        if (selectedObject) {
            const updatedObj = orbitalObjects.find(obj => obj.id === selectedObject.id);
            if (updatedObj) {
                updateObjectDetails(updatedObj);
                selectedObject = updatedObj;
            }
        }
        
        // Update objects list
        populateObjectsList();
    }, 30000);
});