// Room prices
const roomPrices = {
    normal: 380,
    premium: 420,
    deluxe: 730
};

// Get form elements
const roomTypeSelect = document.getElementById('roomType');
const checkInInput = document.getElementById('checkIn');
const checkOutInput = document.getElementById('checkOut');
const guestsSelect = document.getElementById('guests');
const bookingForm = document.getElementById('bookingForm');

// Get summary elements
const summaryRoom = document.getElementById('summaryRoom');
const summaryCheckIn = document.getElementById('summaryCheckIn');
const summaryCheckOut = document.getElementById('summaryCheckOut');
const summaryNights = document.getElementById('summaryNights');
const summaryGuests = document.getElementById('summaryGuests');
const summaryTotal = document.getElementById('summaryTotal');

// Calculate number of nights between two dates
function calculateNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0;
    
    const date1 = new Date(checkIn);
    const date2 = new Date(checkOut);
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
}

// Update booking summary
function updateSummary() {
    // Update room type
    const roomType = roomTypeSelect.value;
    if (roomType) {
        const roomText = roomTypeSelect.options[roomTypeSelect.selectedIndex].text;
        summaryRoom.textContent = roomText.split(' - ')[0];
    } else {
        summaryRoom.textContent = 'Not selected';
    }
    
    // Update dates
    const checkIn = checkInInput.value;
    const checkOut = checkOutInput.value;
    
    if (checkIn) {
        const checkInDate = new Date(checkIn);
        summaryCheckIn.textContent = checkInDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    } else {
        summaryCheckIn.textContent = '-';
    }
    
    if (checkOut) {
        const checkOutDate = new Date(checkOut);
        summaryCheckOut.textContent = checkOutDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    } else {
        summaryCheckOut.textContent = '-';
    }
    
    // Update number of nights
    const nights = calculateNights(checkIn, checkOut);
    summaryNights.textContent = nights > 0 ? nights : '0';
    
    // Update guests
    const guests = guestsSelect.value;
    summaryGuests.textContent = guests || '-';
    
    // Calculate and update total
    if (roomType && checkIn && checkOut && nights > 0) {
        const pricePerNight = roomPrices[roomType];
        const total = pricePerNight * nights;
        summaryTotal.textContent = `$${total.toLocaleString()}`;
    } else {
        summaryTotal.textContent = '$0';
    }
}

// Add event listeners
if (roomTypeSelect) {
    roomTypeSelect.addEventListener('change', updateSummary);
}

if (checkInInput) {
    checkInInput.addEventListener('change', function() {
        // Set minimum checkout date to be after check-in
        if (this.value) {
            const checkInDate = new Date(this.value);
            checkInDate.setDate(checkInDate.getDate() + 1);
            const minCheckOut = checkInDate.toISOString().split('T')[0];
            checkOutInput.setAttribute('min', minCheckOut);
            
            // If checkout is before new minimum, reset it
            if (checkOutInput.value && checkOutInput.value <= this.value) {
                checkOutInput.value = '';
            }
        }
        updateSummary();
    });
}

if (checkOutInput) {
    checkOutInput.addEventListener('change', updateSummary);
}

if (guestsSelect) {
    guestsSelect.addEventListener('change', updateSummary);
}

// Handle form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!this.checkValidity()) {
            e.stopPropagation();
            this.classList.add('was-validated');
            return;
        }
        
        // Get form data
        const formData = new FormData(bookingForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Calculate nights and total
        const nights = calculateNights(data.checkIn, data.checkOut);
        const roomType = data.roomType;
        const total = roomPrices[roomType] * nights;
        
        // Here you would typically send this to your PHP backend
        console.log('Booking Data:', data);
        console.log('Total Nights:', nights);
        console.log('Total Price:', total);
        
        // Show success message
        alert(`Booking confirmed!\n\nRoom: ${roomTypeSelect.options[roomTypeSelect.selectedIndex].text.split(' - ')[0]}\nCheck-in: ${new Date(data.checkIn).toLocaleDateString()}\nCheck-out: ${new Date(data.checkOut).toLocaleDateString()}\nNights: ${nights}\nTotal: $${total}\n\nYou will receive a confirmation email shortly.`);
        
        // Reset form
        bookingForm.reset();
        bookingForm.classList.remove('was-validated');
        updateSummary();
    });
}

// Initial summary update
updateSummary();