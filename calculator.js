// Pricing configuration based on requirements
const PRICING = {
    mainCleans: {
        lite: { base: 75, perSqft: 0.13, name: 'Lite Clean' },
        standard: { base: 100, perSqft: 0.15, name: 'Standard Clean' },
        deep: { base: 125, perSqft: 0.20, name: 'Deep Clean' },
        xtreme: { base: 0, perSqft: 1.00, name: 'X-Treme Clean' },
        moveinout: { base: 100, perSqft: 0.15, name: 'Move In/Out Clean' },
        afterevent: { base: 200, perSqft: 0.20, name: 'After Event/Party Clean' },
        postrenovation: { base: 200, perSqft: 0.15, name: 'Post-Renovation Clean' },
        carpet: { base: 60, perRoom: 40, name: 'Carpet Cleaning' }
    },
    addons: {
        fridgeCleanout: { price: 30, name: 'Fridge Clean Out' },
        baseboardCleaning: { price: 30, name: 'Base Board Cleaning' },
        petHairRemoval: { price: 60, name: 'Pet Hair Removal' },
        windowCleaning: { price: 100, name: 'Window Cleaning' },
        powerwashWindows: { price: 80, name: 'Power Wash Windows' },
        gutterLeafRemoval: { price: 200, name: 'Gutter Leaf Removal' },
        powerWashing: { price: 200, name: 'Power Washing' },
        poolCleaning: { price: 240, name: 'Pool Cleaning (monthly)' }
    }
};

// Initialize the calculator
document.addEventListener('DOMContentLoaded', function() {
    // Show/hide powerwash option based on window cleaning selection
    document.getElementById('windowCleaning').addEventListener('change', function() {
        const powerwashOption = document.getElementById('powerwashOption');
        const powerwashCheckbox = document.getElementById('powerwashWindows');
        
        if (this.checked) {
            powerwashOption.style.display = 'block';
        } else {
            powerwashOption.style.display = 'none';
            powerwashCheckbox.checked = false;
        }
        updateQuote();
    });

    // Show/hide rooms input based on service type
    document.getElementById('cleanType').addEventListener('change', function() {
        const roomsGroup = document.getElementById('roomsGroup');
        const sqftGroup = document.getElementById('sqftGroup');
        
        if (this.value === 'carpet') {
            roomsGroup.style.display = 'block';
            sqftGroup.style.display = 'none';
        } else {
            roomsGroup.style.display = 'none';
            sqftGroup.style.display = 'block';
        }
        updateQuote();
    });

    // Initialize with empty quote
    updateQuote();
});

function updateQuote() {
    const cleanType = document.getElementById('cleanType').value;
    const squareFootage = parseFloat(document.getElementById('squareFootage').value) || 0;
    const rooms = parseInt(document.getElementById('rooms').value) || 0;
    
    let total = 0;
    let breakdown = [];
    
    // Calculate main cleaning service cost
    if (cleanType && PRICING.mainCleans[cleanType]) {
        const service = PRICING.mainCleans[cleanType];
        let serviceCost = 0;
        
        if (cleanType === 'carpet') {
            // Carpet cleaning: base + per room
            serviceCost = service.base + (service.perRoom * rooms);
            if (rooms > 0) {
                breakdown.push({
                    description: `${service.name} (${rooms} room${rooms > 1 ? 's' : ''})`,
                    amount: serviceCost,
                    details: `$${service.base} base + $${service.perRoom} × ${rooms} rooms`
                });
            }
        } else {
            // Other services: base + per sqft
            serviceCost = service.base + (service.perSqft * squareFootage);
            if (squareFootage > 0) {
                breakdown.push({
                    description: `${service.name} (${squareFootage} sqft)`,
                    amount: serviceCost,
                    details: service.base > 0 ? 
                        `$${service.base} base + $${service.perSqft} × ${squareFootage} sqft` : 
                        `$${service.perSqft} × ${squareFootage} sqft`
                });
            }
        }
        
        total += serviceCost;
    }
    
    // Calculate add-on services
    const addons = [
        'fridgeCleanout', 'baseboardCleaning', 'petHairRemoval', 'windowCleaning',
        'gutterLeafRemoval', 'powerWashing', 'poolCleaning'
    ];
    
    addons.forEach(addonId => {
        const checkbox = document.getElementById(addonId);
        if (checkbox && checkbox.checked) {
            const addon = PRICING.addons[addonId];
            total += addon.price;
            breakdown.push({
                description: addon.name,
                amount: addon.price
            });
        }
    });
    
    // Special handling for powerwash windows (only if window cleaning is selected)
    const windowCleaningChecked = document.getElementById('windowCleaning').checked;
    const powerwashWindowsChecked = document.getElementById('powerwashWindows').checked;
    
    if (windowCleaningChecked && powerwashWindowsChecked) {
        const addon = PRICING.addons.powerwashWindows;
        total += addon.price;
        breakdown.push({
            description: addon.name,
            amount: addon.price
        });
    }
    
    // Display the breakdown
    displayQuoteBreakdown(breakdown, total);
}

function displayQuoteBreakdown(breakdown, total) {
    const breakdownElement = document.getElementById('quoteBreakdown');
    const totalElement = document.getElementById('totalAmount');
    
    // Clear previous breakdown
    breakdownElement.innerHTML = '';
    
    if (breakdown.length === 0) {
        breakdownElement.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">Select services to see your quote</p>';
        totalElement.textContent = '0.00';
        return;
    }
    
    // Display each breakdown item
    breakdown.forEach(item => {
        const breakdownItem = document.createElement('div');
        breakdownItem.className = 'breakdown-item';
        
        breakdownItem.innerHTML = `
            <div class="description">
                ${item.description}
                ${item.details ? `<br><small style="color: #999;">${item.details}</small>` : ''}
            </div>
            <div class="amount">$${item.amount.toFixed(2)}</div>
        `;
        
        breakdownElement.appendChild(breakdownItem);
    });
    
    // Display total
    totalElement.textContent = total.toFixed(2);
}

// Utility function to format currency
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

// Validation functions
function validateInputs() {
    const cleanType = document.getElementById('cleanType').value;
    const squareFootage = parseFloat(document.getElementById('squareFootage').value) || 0;
    const rooms = parseInt(document.getElementById('rooms').value) || 0;
    
    let isValid = true;
    let errors = [];
    
    if (!cleanType) {
        errors.push('Please select a cleaning service type');
        isValid = false;
    }
    
    if (cleanType === 'carpet' && rooms <= 0) {
        errors.push('Please enter the number of rooms for carpet cleaning');
        isValid = false;
    }
    
    if (cleanType !== 'carpet' && cleanType && squareFootage <= 0) {
        errors.push('Please enter the square footage for the selected service');
        isValid = false;
    }
    
    return { isValid, errors };
}