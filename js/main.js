// Main Application Logic
let searchResults = {
    warehouses: [],
    shipping: [],
    routes: [],
    searchParams: {}
};

let comparisonList = [];

// Initialize app on DOM load
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Setup event listeners
    setupSearchForm();
    setupTabNavigation();
    setupFilterSort();
    setupModals();
    setupMobileMenu();
    setupScrollToTop();
}

// Search Form Handler
function setupSearchForm() {
    const searchForm = document.getElementById('searchForm');
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSearch();
    });

    const newSearchBtn = document.getElementById('newSearchBtn');
    newSearchBtn.addEventListener('click', function() {
        document.getElementById('results').style.display = 'none';
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        searchForm.reset();
    });
}

function handleSearch() {
    // Get form values
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;

    // Store search params
    searchResults.searchParams = {
        length, width, height, weight, origin, destination,
        volume: (length * width * height) / 1000000 // Convert to cubic meters
    };

    // Calculate distance
    const distance = dataHelpers.calculateDistance(origin, destination);

    // Get results
    searchResults.warehouses = getWarehouseResults(origin, destination);
    searchResults.shipping = getShippingResults(weight, distance);
    searchResults.routes = getRouteResults(origin, destination, distance);

    // Display results
    displayResults();

    // Scroll to results
    document.getElementById('results').style.display = 'block';
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function getWarehouseResults(origin, destination) {
    const originWarehouses = dataHelpers.getWarehousesNear(origin);
    const destinationWarehouses = dataHelpers.getWarehousesNear(destination);
    
    // Combine and remove duplicates
    const allWarehouses = [...originWarehouses, ...destinationWarehouses];
    const uniqueWarehouses = Array.from(new Map(allWarehouses.map(wh => [wh.id, wh])).values());
    
    return uniqueWarehouses.slice(0, 8);
}

function getShippingResults(weight, distance) {
    return logisticsData.shippingProviders.map(provider => {
        const totalCost = dataHelpers.calculateShippingCost(weight, provider.baseRate, distance);
        const efficiencyScore = dataHelpers.calculateEfficiencyScore(distance, provider.deliveryDays, provider.baseRate);
        
        return {
            ...provider,
            totalCost: parseFloat(totalCost),
            weight: weight,
            distance: distance,
            efficiencyScore: parseFloat(efficiencyScore)
        };
    }).sort((a, b) => a.totalCost - b.totalCost);
}

function getRouteResults(origin, destination, distance) {
    const routeInfo = dataHelpers.getRouteInfo(origin, destination);
    
    const routes = [{
        id: 'primary',
        type: 'Primary Route',
        cities: routeInfo.primaryRoute,
        highway: routeInfo.highway,
        distance: routeInfo.distance || distance,
        estimatedTime: routeInfo.estimatedTime || `${Math.round(distance / 60)} hours`,
        efficiencyScore: 9.2,
        tollCost: routeInfo.tollCost || 'Varies'
    }];

    // Add alternative routes if available
    if (routeInfo.alternativeRoutes && routeInfo.alternativeRoutes.length > 0) {
        routeInfo.alternativeRoutes.forEach((alt, index) => {
            routes.push({
                id: `alternative-${index}`,
                type: 'Alternative Route',
                cities: alt.cities,
                highway: alt.highway,
                distance: alt.distance,
                estimatedTime: `${Math.round(alt.distance / 60)} hours`,
                efficiencyScore: 8.5 - (index * 0.3),
                tollCost: alt.tollCost || 'Varies'
            });
        });
    }

    return routes;
}

function displayResults() {
    const { origin, destination, weight } = searchResults.searchParams;
    const distance = dataHelpers.calculateDistance(origin, destination);

    // Update results header
    document.getElementById('resultsRoute').textContent = 
        `${origin} → ${destination} | ${weight} kg | ${distance} km`;

    // Update quick stats
    updateQuickStats();

    // Display best value option
    displayBestValue();

    // Display all sections
    displayWarehouses();
    displayShipping();
    displayRoutes();

    // Update overview sections
    updateOverviewSections();
}

function updateQuickStats() {
    document.getElementById('warehouseCount').textContent = searchResults.warehouses.length;
    
    const bestRate = Math.min(...searchResults.shipping.map(s => s.baseRate));
    document.getElementById('bestRate').textContent = `$${bestRate}`;
    
    const fastestDelivery = Math.min(...searchResults.shipping.map(s => s.deliveryDays.min));
    document.getElementById('fastestDelivery').textContent = fastestDelivery;
    
    document.getElementById('routeDistance').textContent = searchResults.routes[0].distance;
}

function displayBestValue() {
    const bestShipping = searchResults.shipping[0]; // Already sorted by price
    const bestValueCard = document.getElementById('bestValueCard');

    bestValueCard.innerHTML = `
        <div class="best-value-badge">
            <i class="fas fa-trophy"></i>
            Best Value Recommendation
        </div>
        <h3>${bestShipping.name}</h3>
        <div class="best-value-details">
            <div>
                <span>Rate per kg:</span>
                <strong>$${bestShipping.baseRate}</strong>
            </div>
            <div>
                <span>Total Cost:</span>
                <strong>$${bestShipping.totalCost}</strong>
            </div>
            <div>
                <span>Delivery Time:</span>
                <strong>${bestShipping.deliveryDays.min}-${bestShipping.deliveryDays.max} days</strong>
            </div>
            <div>
                <span>Efficiency Score:</span>
                <strong>${bestShipping.efficiencyScore}/10</strong>
            </div>
        </div>
        <button class="btn-primary" onclick="requestQuote('${bestShipping.id}', '${bestShipping.name}')">
            <i class="fas fa-paper-plane"></i> Request Quote
        </button>
    `;
}

function displayWarehouses() {
    const warehousesList = document.getElementById('warehousesList');
    
    warehousesList.innerHTML = searchResults.warehouses.map(warehouse => `
        <div class="warehouse-card">
            <div class="compare-checkbox">
                <input type="checkbox" onchange="handleCompareToggle('warehouse', '${warehouse.id}', this.checked)">
            </div>
            <div class="card-header">
                <div>
                    <h3 class="card-title">${warehouse.name}</h3>
                    <p class="card-subtitle">
                        <i class="fas fa-map-marker-alt"></i> ${warehouse.location}, ${warehouse.area}
                    </p>
                </div>
                ${warehouse.verified ? '<span class="badge badge-verified"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
            </div>
            
            <div class="rating">
                <span class="stars">${dataHelpers.getStarRating(warehouse.rating)}</span>
                <span class="rating-value">${warehouse.rating}</span>
                <span class="rating-count">(${warehouse.reviews} reviews)</span>
            </div>

            <div class="card-details">
                <div class="detail-item">
                    <i class="fas fa-warehouse"></i>
                    <span class="detail-label">Capacity:</span>
                    <span class="detail-value">${warehouse.capacity}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-dollar-sign"></i>
                    <span class="detail-label">Monthly Rate:</span>
                    <span class="detail-value">${warehouse.monthlyRate}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-phone"></i>
                    <span class="detail-label">Contact:</span>
                    <span class="detail-value">${warehouse.contact}</span>
                </div>
            </div>

            <div class="card-features">
                ${warehouse.features.map(feature => `
                    <span class="feature-tag">${feature}</span>
                `).join('')}
            </div>

            <div class="card-actions">
                <button class="btn-secondary" onclick="requestQuote('${warehouse.id}', '${warehouse.name}')">
                    <i class="fas fa-envelope"></i> Request Info
                </button>
                <button class="btn-primary" onclick="window.open('tel:${warehouse.contact.replace(/\s/g, '')}')">
                    <i class="fas fa-phone"></i> Call Now
                </button>
            </div>
        </div>
    `).join('');
}

function displayShipping() {
    const shippingList = document.getElementById('shippingList');
    
    shippingList.innerHTML = searchResults.shipping.map((provider, index) => `
        <div class="shipping-card">
            <div class="compare-checkbox">
                <input type="checkbox" onchange="handleCompareToggle('shipping', '${provider.id}', this.checked)">
            </div>
            <div class="card-header">
                <div>
                    <h3 class="card-title">${provider.name}</h3>
                    <p class="card-subtitle">
                        <i class="fas fa-truck"></i> ${provider.type} Service | ${provider.coverage}
                    </p>
                </div>
                <div>
                    ${provider.verified ? '<span class="badge badge-verified"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                    ${index === 0 ? '<span class="badge badge-best"><i class="fas fa-star"></i> Best Price</span>' : ''}
                    ${provider.type === 'Express' ? '<span class="badge badge-express"><i class="fas fa-bolt"></i> Express</span>' : ''}
                </div>
            </div>

            <div class="rating">
                <span class="stars">${dataHelpers.getStarRating(provider.rating)}</span>
                <span class="rating-value">${provider.rating}</span>
                <span class="rating-count">(${provider.reviews} reviews)</span>
            </div>

            <div class="price-info">
                <div class="price-label">Total Cost</div>
                <div>
                    <span class="price-value">$${provider.totalCost}</span>
                    <span class="price-unit">($${provider.baseRate}/kg)</span>
                </div>
            </div>

            <div class="card-details">
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span class="detail-label">Delivery Time:</span>
                    <span class="detail-value">${provider.deliveryDays.min}-${provider.deliveryDays.max} days</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-chart-line"></i>
                    <span class="detail-label">Efficiency Score:</span>
                    <span class="detail-value">${provider.efficiencyScore}/10</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-road"></i>
                    <span class="detail-label">Distance:</span>
                    <span class="detail-value">${provider.distance} km</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-phone"></i>
                    <span class="detail-label">Contact:</span>
                    <span class="detail-value">${provider.contact}</span>
                </div>
            </div>

            <div class="card-features">
                ${provider.features.map(feature => `
                    <span class="feature-tag">${feature}</span>
                `).join('')}
            </div>

            <div class="card-actions">
                <button class="btn-secondary" onclick="requestQuote('${provider.id}', '${provider.name}')">
                    <i class="fas fa-envelope"></i> Get Quote
                </button>
                <button class="btn-primary" onclick="window.open('tel:${provider.contact.replace(/\s/g, '')}')">
                    <i class="fas fa-phone"></i> Call Now
                </button>
            </div>
        </div>
    `).join('');
}

function displayRoutes() {
    const routesList = document.getElementById('routesList');
    
    routesList.innerHTML = searchResults.routes.map(route => `
        <div class="route-card">
            <div class="route-header">
                <span class="route-badge ${route.type === 'Primary Route' ? 'primary' : 'alternative'}">
                    ${route.type === 'Primary Route' ? '<i class="fas fa-star"></i>' : '<i class="fas fa-road"></i>'}
                    ${route.type}
                </span>
                <div class="efficiency-score">
                    <i class="fas fa-tachometer-alt"></i>
                    ${route.efficiencyScore}/10
                </div>
            </div>

            <div class="route-path">
                <strong>Route:</strong>
                <div class="route-cities">
                    ${route.cities.map((city, index) => `
                        <span class="route-city">${city}</span>
                        ${index < route.cities.length - 1 ? '<i class="fas fa-arrow-right route-arrow"></i>' : ''}
                    `).join('')}
                </div>
            </div>

            <div class="card-details" style="margin-top: 1rem;">
                <div class="detail-item">
                    <i class="fas fa-road"></i>
                    <span class="detail-label">Highway:</span>
                    <span class="detail-value">${route.highway}</span>
                </div>
            </div>

            <div class="route-stats">
                <div class="route-stat">
                    <span class="route-stat-value">${route.distance} km</span>
                    <span class="route-stat-label">Distance</span>
                </div>
                <div class="route-stat">
                    <span class="route-stat-value">${route.estimatedTime}</span>
                    <span class="route-stat-label">Est. Time</span>
                </div>
            </div>
        </div>
    `).join('');

    // Display route map
    displayRouteMap();
}

function displayRouteMap() {
    const routeMap = document.getElementById('routeMap');
    const primaryRoute = searchResults.routes[0];
    
    routeMap.innerHTML = `
        <h3 style="margin-bottom: 1.5rem; color: var(--dark-gray);">
            <i class="fas fa-map"></i> Route Visualization
        </h3>
        <div style="background: #f0f4f8; border-radius: 10px; padding: 2rem; text-align: center;">
            <div style="margin-bottom: 1.5rem;">
                <i class="fas fa-map-marked-alt" style="font-size: 4rem; color: var(--primary-color);"></i>
            </div>
            <h4 style="color: var(--dark-gray); margin-bottom: 1rem;">Primary Route Map</h4>
            <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap;">
                ${primaryRoute.cities.map((city, index) => `
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="background: var(--primary-color); color: white; padding: 0.75rem 1.5rem; border-radius: 25px; font-weight: 600;">
                            ${city}
                        </div>
                        ${index < primaryRoute.cities.length - 1 ? 
                            '<i class="fas fa-arrow-right" style="color: var(--primary-color); font-size: 1.5rem;"></i>' : 
                            ''}
                    </div>
                `).join('')}
            </div>
            <div style="margin-top: 2rem; padding: 1rem; background: white; border-radius: 8px;">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                    <div>
                        <div style="font-size: 0.875rem; color: var(--medium-gray);">Highway</div>
                        <div style="font-weight: 600; color: var(--dark-gray); margin-top: 0.25rem;">${primaryRoute.highway}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--medium-gray);">Distance</div>
                        <div style="font-weight: 600; color: var(--dark-gray); margin-top: 0.25rem;">${primaryRoute.distance} km</div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--medium-gray);">Est. Time</div>
                        <div style="font-weight: 600; color: var(--dark-gray); margin-top: 0.25rem;">${primaryRoute.estimatedTime}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function updateOverviewSections() {
    // Overview warehouses
    const overviewWarehouses = document.getElementById('overviewWarehouses');
    overviewWarehouses.innerHTML = `
        <h3 style="margin-bottom: 1rem;"><i class="fas fa-warehouse"></i> Top Warehouses</h3>
        <div style="display: grid; gap: 1rem;">
            ${searchResults.warehouses.slice(0, 3).map(wh => `
                <div style="background: white; padding: 1rem; border-radius: 10px; box-shadow: var(--shadow);">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                        <div>
                            <strong>${wh.name}</strong>
                            <div style="font-size: 0.875rem; color: var(--medium-gray);">
                                <i class="fas fa-map-marker-alt"></i> ${wh.location}
                            </div>
                        </div>
                        <span class="stars">${dataHelpers.getStarRating(wh.rating)}</span>
                    </div>
                    <div style="font-size: 0.875rem; color: var(--medium-gray);">
                        ${wh.capacity} | ${wh.monthlyRate}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    // Overview shipping
    const overviewShipping = document.getElementById('overviewShipping');
    overviewShipping.innerHTML = `
        <h3 style="margin-bottom: 1rem;"><i class="fas fa-truck"></i> Best Shipping Rates</h3>
        <div style="display: grid; gap: 1rem;">
            ${searchResults.shipping.slice(0, 3).map((sp, index) => `
                <div style="background: white; padding: 1rem; border-radius: 10px; box-shadow: var(--shadow);">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                        <div>
                            <strong>${sp.name}</strong>
                            ${index === 0 ? '<span class="badge badge-best" style="margin-left: 0.5rem;"><i class="fas fa-star"></i> Best</span>' : ''}
                            <div style="font-size: 0.875rem; color: var(--medium-gray);">
                                <i class="fas fa-clock"></i> ${sp.deliveryDays.min}-${sp.deliveryDays.max} days
                            </div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color);">$${sp.totalCost}</div>
                            <div style="font-size: 0.75rem; color: var(--medium-gray);">$${sp.baseRate}/kg</div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Tab Navigation
function setupTabNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
}

function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));

    // Add active class to selected tab
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}Tab`).classList.add('active');
}

// Filter and Sort
function setupFilterSort() {
    const filterType = document.getElementById('filterType');
    const sortBy = document.getElementById('sortBy');

    filterType.addEventListener('change', applyFilters);
    sortBy.addEventListener('change', applyFilters);
}

function applyFilters() {
    const filterType = document.getElementById('filterType').value;
    const sortBy = document.getElementById('sortBy').value;

    // Filter shipping providers
    let filteredShipping = [...searchResults.shipping];

    if (filterType === 'verified') {
        filteredShipping = filteredShipping.filter(sp => sp.verified);
    } else if (filterType === 'express') {
        filteredShipping = filteredShipping.filter(sp => sp.type === 'Express');
    } else if (filterType === 'economy') {
        filteredShipping = filteredShipping.filter(sp => sp.type === 'Economy');
    }

    // Sort
    if (sortBy === 'price') {
        filteredShipping.sort((a, b) => a.totalCost - b.totalCost);
    } else if (sortBy === 'rating') {
        filteredShipping.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'speed') {
        filteredShipping.sort((a, b) => a.deliveryDays.min - b.deliveryDays.min);
    } else if (sortBy === 'recommended') {
        filteredShipping.sort((a, b) => b.efficiencyScore - a.efficiencyScore);
    }

    // Update display with filtered results
    const originalShipping = searchResults.shipping;
    searchResults.shipping = filteredShipping;
    displayShipping();
    searchResults.shipping = originalShipping; // Restore original for other operations
}

// Comparison functionality
function handleCompareToggle(type, id, checked) {
    if (checked) {
        if (comparisonList.length < 3) {
            comparisonList.push({ type, id });
        } else {
            alert('You can only compare up to 3 items at a time.');
            event.target.checked = false;
            return;
        }
    } else {
        comparisonList = comparisonList.filter(item => !(item.type === type && item.id === id));
    }

    updateComparisonBar();
}

function updateComparisonBar() {
    const comparisonBar = document.getElementById('comparisonBar');
    const comparisonCount = document.getElementById('comparisonCount');

    if (comparisonList.length > 0) {
        comparisonBar.style.display = 'block';
        comparisonCount.textContent = comparisonList.length;
    } else {
        comparisonBar.style.display = 'none';
    }
}

document.getElementById('compareBtn')?.addEventListener('click', showComparison);
document.getElementById('clearComparisonBtn')?.addEventListener('click', clearComparison);

function showComparison() {
    if (comparisonList.length < 2) {
        alert('Please select at least 2 items to compare.');
        return;
    }

    const comparisonTable = document.getElementById('comparisonTable');
    const items = comparisonList.map(item => {
        if (item.type === 'warehouse') {
            return searchResults.warehouses.find(wh => wh.id === item.id);
        } else {
            return searchResults.shipping.find(sp => sp.id === item.id);
        }
    });

    // Build comparison table
    let tableHTML = '<table><thead><tr><th>Feature</th>';
    items.forEach(item => {
        tableHTML += `<th>${item.name}</th>`;
    });
    tableHTML += '</tr></thead><tbody>';

    // Add rows based on item type
    if (items[0].capacity) { // Warehouses
        const rows = [
            { label: 'Location', key: 'location' },
            { label: 'Capacity', key: 'capacity' },
            { label: 'Monthly Rate', key: 'monthlyRate' },
            { label: 'Rating', key: 'rating' },
            { label: 'Type', key: 'type' }
        ];

        rows.forEach(row => {
            tableHTML += `<tr><td><strong>${row.label}</strong></td>`;
            items.forEach(item => {
                tableHTML += `<td>${item[row.key]}</td>`;
            });
            tableHTML += '</tr>';
        });
    } else { // Shipping
        const rows = [
            { label: 'Type', key: 'type' },
            { label: 'Rate per kg', key: 'baseRate', prefix: '$' },
            { label: 'Total Cost', key: 'totalCost', prefix: '$' },
            { label: 'Delivery Time', fn: (item) => `${item.deliveryDays.min}-${item.deliveryDays.max} days` },
            { label: 'Rating', key: 'rating' },
            { label: 'Efficiency Score', key: 'efficiencyScore' }
        ];

        rows.forEach(row => {
            tableHTML += `<tr><td><strong>${row.label}</strong></td>`;
            items.forEach(item => {
                const value = row.fn ? row.fn(item) : (row.prefix || '') + item[row.key];
                tableHTML += `<td>${value}</td>`;
            });
            tableHTML += '</tr>';
        });
    }

    tableHTML += '</tbody></table>';
    comparisonTable.innerHTML = tableHTML;

    // Show modal
    document.getElementById('comparisonModal').classList.add('active');
}

function clearComparison() {
    comparisonList = [];
    document.querySelectorAll('.compare-checkbox input').forEach(cb => cb.checked = false);
    updateComparisonBar();
}

// Modal functionality
function setupModals() {
    const quoteModal = document.getElementById('quoteModal');
    const comparisonModal = document.getElementById('comparisonModal');
    const closeModal = document.getElementById('closeModal');
    const closeComparisonModal = document.getElementById('closeComparisonModal');
    const quoteForm = document.getElementById('quoteForm');

    closeModal.addEventListener('click', () => {
        quoteModal.classList.remove('active');
    });

    closeComparisonModal.addEventListener('click', () => {
        comparisonModal.classList.remove('active');
    });

    // Close on outside click
    [quoteModal, comparisonModal].forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });

    // Quote form submission
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            provider: document.getElementById('quoteProvider').value,
            name: document.getElementById('quoteName').value,
            company: document.getElementById('quoteCompany').value,
            email: document.getElementById('quoteEmail').value,
            phone: document.getElementById('quotePhone').value,
            requirements: document.getElementById('quoteRequirements').value
        };

        // In a real application, this would send data to a server
        console.log('Quote request:', formData);
        
        alert(`Thank you! Your quote request has been sent to ${formData.provider}. They will contact you shortly at ${formData.email}.`);
        
        quoteModal.classList.remove('active');
        quoteForm.reset();
    });
}

function requestQuote(providerId, providerName) {
    document.getElementById('quoteProvider').value = providerName;
    document.getElementById('quoteModal').classList.add('active');
}

// Mobile menu
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenuBtn.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'white';
        navMenu.style.flexDirection = 'column';
        navMenu.style.padding = '1rem';
        navMenu.style.boxShadow = 'var(--shadow)';
    });
}

// Scroll to top on page reload
function setupScrollToTop() {
    window.addEventListener('load', () => {
        window.scrollTo(0, 0);
    });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                document.querySelector('.nav-menu').style.display = 'none';
            }
        }
    });
});
