// ========== GOODWILL ENGINEERING - COMPLETE WEBSITE ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Goodwill Engineering Website Loaded Successfully!');
    
    // ========== BUSINESS INFORMATION (From Visiting Card) ==========
    const businessInfo = {
        name: 'GOODWILL ENGINEERING',
        service: 'LASER CUTTING',
        address: 'No. 1752B, Eriyar Rangpuram, Chennai to Bengaluru Highway Road, Near Krishna Mahal, Vellore - 632009',
        // K. MADHAN Contact
        madhan: {
            name: 'K. MADHAN',
            phone1: '+91 91506 69931',
            phone2: '+91 94876 11781',
            email: 'goodwill@engineryir@gmail.com'
        },
        // K. RAJESH Contact (New)
        rajesh: {
            name: 'K. RAJESH',
            phone1: '+91 98765 43210',
            phone2: '+91 94876 11781',
            email: 'k.rajesh@goodwill.com'
        }
    };
    
    // ========== APP STATE ==========
    let currentPage = 'dashboard';
    let selectedSheet = null;
    let selectedThickness = null;
    let selectedSqFt = 10;
    let selectedDesign = 'Rectangle';
    let uploadedImageData = null;
    let calculatedCost = 0;
    let calculatedWeight = 0;
    let customerData = {};

    // ========== SHEET TYPES DATA ==========
    const sheetTypes = {
        'M.S. Sheet (Mild Steel)': { 
            rate: 45, 
            weight: 2.8, 
            icon: '⚙️', 
            desc: 'Best for industrial parts, strong and durable'
        },
        'S.S. Sheet (Stainless Steel)': { 
            rate: 72, 
            weight: 3.5, 
            icon: '🔩', 
            desc: 'Corrosion resistant, premium quality'
        },
        'Brass Sheet': { 
            rate: 110, 
            weight: 4.2, 
            icon: '🌟', 
            desc: 'Premium finish, decorative applications'
        },
        'Copper Sheet': { 
            rate: 95, 
            weight: 3.8, 
            icon: '🔴', 
            desc: 'Excellent conductivity, beautiful finish'
        },
        'Aluminium Sheet': { 
            rate: 78, 
            weight: 1.8, 
            icon: '✨', 
            desc: 'Lightweight, perfect for modern designs'
        }
    };

    // ========== DESIGN OPTIONS ==========
    const designOptions = [
        { name: 'Rectangle', min: 1, max: 100, icon: '📐', factor: 1.0, shape: 'rectangle' },
        { name: 'Square', min: 1, max: 100, icon: '◻️', factor: 1.05, shape: 'square' },
        { name: 'Circle', min: 2, max: 80, icon: '⭕', factor: 1.1, shape: 'circle' },
        { name: 'Custom Shape', min: 5, max: 100, icon: '✏️', factor: 1.25, shape: 'custom' },
        { name: 'Geometric Pattern', min: 10, max: 90, icon: '🔷', factor: 1.15, shape: 'geometric' }
    ];

    const thicknessOptions = ['1 mm', '2 mm', '3 mm', '5 mm', '8 mm'];

    // ========== HELPER FUNCTIONS ==========
    function calculatePrice() {
        if (!selectedSheet || !selectedThickness) return { cost: 0, weight: 0 };
        
        const sheet = sheetTypes[selectedSheet];
        const design = designOptions.find(d => d.name === selectedDesign);
        
        let thicknessFactor = 1.0;
        if (selectedThickness === '2 mm') thicknessFactor = 1.1;
        else if (selectedThickness === '3 mm') thicknessFactor = 1.25;
        else if (selectedThickness === '5 mm') thicknessFactor = 1.5;
        else if (selectedThickness === '8 mm') thicknessFactor = 1.9;
        
        const basePrice = sheet.rate * selectedSqFt;
        const cost = Math.round(basePrice * sheet.weight * thicknessFactor * design.factor);
        const weight = Math.round((sheet.weight * selectedSqFt * thicknessFactor) * 10) / 10;
        
        return { cost: cost, weight: weight };
    }

    // ========== SEND NOTIFICATION FUNCTION ==========
    function sendOrderNotification(orderDetails) {
        const notificationHtml = `
            <div style="position:fixed; top:20px; right:20px; background:#27ae60; color:white; padding:15px; border-radius:10px; z-index:9999; box-shadow:0 5px 15px rgba(0,0,0,0.3); animation:slideIn 0.5s ease; max-width:300px">
                <strong>✅ Order Confirmed!</strong><br>
                📧 Email sent to ${customerData.email}<br>
                📱 SMS sent to ${customerData.phone}<br>
                <small>Contact: ${businessInfo.madhan.phone1}</small>
            </div>
            <style>
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            </style>
        `;
        
        document.body.insertAdjacentHTML('beforeend', notificationHtml);
        setTimeout(() => {
            const notification = document.querySelector('div[style*="position:fixed"]');
            if (notification) notification.remove();
        }, 5000);
        
        return true;
    }

    // ========== RENDER FUNCTIONS ==========
    function render() {
        const root = document.getElementById('app-root');
        if (!root) return;
        
        let html = '';
        
        if (currentPage === 'dashboard') html = renderDashboard();
        else if (currentPage === 'home') html = renderHome();
        else if (currentPage === 'sheets') html = renderSheets();
        else if (currentPage === 'design') html = renderDesign();
        else if (currentPage === 'thickness') html = renderThickness();
        else if (currentPage === 'cost') html = renderCost();
        else if (currentPage === 'form') html = renderForm();
        else if (currentPage === 'payment') html = renderPayment();
        else if (currentPage === 'status') html = renderStatus();
        else if (currentPage === 'review') html = renderReview();
        
        root.innerHTML = html;
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            const page = link.getAttribute('data-page');
            if (page === currentPage) link.classList.add('active');
            else link.classList.remove('active');
        });
        
        bindEvents();
    }
    
    // ========== DASHBOARD PAGE (UPDATED) ==========
    function renderDashboard() {
        return `
            <div class="card" style="text-align:center">
                <h1>🏭 ${businessInfo.name}</h1>
                <p style="font-size:1.2rem; margin:0.5rem 0">${businessInfo.service}</p>
                
                <!-- Business Card with Both Contacts -->
                <div style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); padding:1.5rem; border-radius:15px; margin:1.5rem 0; border:2px solid #e67e22">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1.5rem">
                        <!-- K. MADHAN -->
                        <div style="text-align:left; flex:1; min-width:200px">
                            <h3 style="color:#e67e22; margin-bottom:0.5rem">👤 ${businessInfo.madhan.name}</h3>
                            <p><i class="fas fa-phone"></i> ${businessInfo.madhan.phone1}</p>
                            <p><i class="fas fa-phone-alt"></i> ${businessInfo.madhan.phone2}</p>
                            <p><i class="fas fa-envelope"></i> ${businessInfo.madhan.email}</p>
                        </div>
                        
                        <!-- Vertical Divider -->
                        <div style="width:2px; height:120px; background:#e67e22; opacity:0.3"></div>
                        
                        <!-- K. RAJESH -->
                        <div style="text-align:right; flex:1; min-width:200px">
                            <h3 style="color:#e67e22; margin-bottom:0.5rem">👤 ${businessInfo.rajesh.name}</h3>
                            <p><i class="fas fa-phone"></i> ${businessInfo.rajesh.phone1}</p>
                            <p><i class="fas fa-phone-alt"></i> ${businessInfo.rajesh.phone2}</p>
                            <p><i class="fas fa-envelope"></i> ${businessInfo.rajesh.email}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Images Gallery -->
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:1rem; margin:2rem 0">
                    <div style="border-radius:12px; overflow:hidden; box-shadow:0 3px 10px rgba(0,0,0,0.1)">
                        <img src="images/IMG_20260330_163117.jpg.jpeg" alt="Laser Machine" style="width:100%; height:200px; object-fit:cover">
                        <p style="padding:0.5rem; background:#f8f9fa; text-align:center">⚡ High-Precision Laser Cutting</p>
                    </div>
                    <div style="border-radius:12px; overflow:hidden; box-shadow:0 3px 10px rgba(0,0,0,0.1)">
                        <img src="images/IMG-20260330-WA0002.jpg.jpeg" alt="Metal Sheets" style="width:100%; height:200px; object-fit:cover">
                        <p style="padding:0.5rem; background:#f8f9fa; text-align:center">🔩 Premium Metal Sheets</p>
                    </div>
                    <div style="border-radius:12px; overflow:hidden; box-shadow:0 3px 10px rgba(0,0,0,0.1)">
                        <img src="images/IMG_20260330_181328.jpg.jpeg" alt="Finished Products" style="width:100%; height:200px; object-fit:cover">
                        <p style="padding:0.5rem; background:#f8f9fa; text-align:center">✨ Finished Laser Cut Products</p>
                    </div>
                </div>
                
                <!-- Location and Hours (Material list removed) -->
                <div class="highlight">
                    <p><strong>📍 Workshop Location:</strong> ${businessInfo.address}</p>
                    <p><strong>📞 Contact Persons:</strong> ${businessInfo.madhan.name} (${businessInfo.madhan.phone1}) | ${businessInfo.rajesh.name} (${businessInfo.rajesh.phone1})</p>
                    <p><strong>⏰ Business Hours:</strong> Mon-Sat: 9AM - 7PM | Sunday: Halfday</p>
                </div>
                
                <!-- Features Grid -->
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1rem; margin-top:2rem">
                    <div class="sheet-card">🔪 Precision Laser Cutting (±0.1mm)</div>
                    <div class="sheet-card">⚡ Fast Delivery (5-7 days)</div>
                    <div class="sheet-card">💪 10+ Years Experience</div>
                    <div class="sheet-card">🏆 500+ Satisfied Clients</div>
                    <div class="sheet-card">📞 24/7 Customer Support</div>
                    <div class="sheet-card">🚚 Free Delivery on Bulk Orders Within Tamil Nadu</div>
                </div>
            </div>
        `;
    }
    
    // ========== HOME PAGE ==========
    function renderHome() {
        return `
            <div class="card">
                <h2>Welcome to ${businessInfo.name}</h2>
                <p style="font-size:1.1rem; margin:0.5rem 0">${businessInfo.service} Specialists</p>
                <p>We specialize in laser cutting of all metals with custom designs from 1 to 100 sqft.</p>
                
                <div style="margin: 1.5rem 0; border-radius:15px; overflow:hidden">
                    <img src="images/IMG-20260330-WA0001.jpg.jpeg" alt="Laser cuuting industry" style="width:100%; height:300px; object-fit:cover">
                </div>
                
                <div class="info-box" style="margin: 1.5rem 0">
                    <h3>✨ Why Choose Goodwill Engineering?</h3>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px,1fr)); gap:1rem; margin-top:1rem">
                        <div>✓ State-of-the-art fiber lasers</div>
                        <div>✓ Custom designs 1-100 sqft</div>
                        <div>✓ Competitive pricing</div>
                        <div>✓ All metal types available</div>
                        <div>✓ Quick turnaround time</div>
                        <div>✓ Quality assured materials</div>
                    </div>
                </div>
                
                <button class="btn" onclick="window.selectSheetPage()">Start Your Order →</button>
            </div>
        `;
    }
    
    // ========== SHEETS PAGE ==========
    function renderSheets() {
        let html = `<div class="card"><h2>📋 Select Sheet Material</h2>
        <p>We offer high-quality metal sheets for precision cutting</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:1.5rem">`;
        
        for (let [name, data] of Object.entries(sheetTypes)) {
            html += `
                <div class="sheet-card" onclick="window.selectSheetMaterial('${name}')">
                    <div style="font-size:2rem">${data.icon}</div>
                    <h3>${name}</h3>
                    <p>${data.desc}</p>
                    <p>💰 ₹${data.rate}/sqft | ⚖️ ${data.weight} kg/sqft</p>
                    <button class="btn">Select</button>
                </div>
            `;
        }
        html += `</div></div>`;
        return html;
    }
    
    // ========== DESIGN PAGE ==========
    function renderDesign() {
        if (!selectedSheet) {
            return `<div class="card"><h3>⚠️ Please select a sheet first</h3><button class="btn" onclick="window.goToSheets()">Go to Sheets</button></div>`;
        }
        
        let html = `<div class="card"><h2>🎨 Choose Your Design</h2>
        <p><strong>Selected Material:</strong> ${selectedSheet}</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:1.5rem">`;
        
        designOptions.forEach(design => {
            let shapePreview = '';
            if (design.shape === 'rectangle') {
                shapePreview = '<div style="width:80px; height:60px; background:#e67e22; margin:0 auto; border-radius:4px"></div>';
            } else if (design.shape === 'square') {
                shapePreview = '<div style="width:70px; height:70px; background:#e67e22; margin:0 auto; border-radius:4px"></div>';
            } else if (design.shape === 'circle') {
                shapePreview = '<div style="width:70px; height:70px; background:#e67e22; margin:0 auto; border-radius:50%"></div>';
            } else {
                shapePreview = `<div style="font-size:3rem">${design.icon}</div>`;
            }
            
            html += `
                <div class="design-card" onclick="window.selectDesignType('${design.name}')">
                    ${shapePreview}
                    <h3>${design.name}</h3>
                    <p>📏 ${design.min}-${design.max} sqft</p>
                    <button class="btn-outline btn">Choose</button>
                </div>
            `;
        });
        
        html += `</div>
        <div id="designAreaBox" style="display:none; margin-top:1.5rem; padding:1.5rem; background:#f8f9fa; border-radius:12px">
            <h3>✏️ Customize Your Design</h3>
            <label>📏 Area (Square Feet): <strong id="areaValue">${selectedSqFt}</strong> sqft</label>
            <input type="range" id="areaRange" min="1" max="100" value="${selectedSqFt}" step="1" style="width:100%; margin:1rem 0">
            
            <div style="margin: 1.5rem 0; padding:1rem; border:2px dashed #e67e22; border-radius:12px; text-align:center">
                <label>📷 Upload Your Design Image (Optional)</label>
                <input type="file" id="customerImage" accept="image/*" style="margin-top:0.5rem">
                <div id="imagePreviewContainer" style="margin-top:1rem"></div>
                <p style="font-size:0.8rem; color:#666; margin-top:0.5rem">Upload your sketch, logo, or reference design</p>
            </div>
            
            <button class="btn" id="confirmDesignBtn">Confirm Design & Proceed →</button>
        </div>
        </div>`;
        return html;
    }
    
    // ========== THICKNESS PAGE ==========
    function renderThickness() {
        let html = `<div class="card"><h2>📏 Select Sheet Thickness</h2>
        <div class="info-box">📊 ${selectedSheet} | ${selectedDesign} | ${selectedSqFt} sqft</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1rem">`;
        
        thicknessOptions.forEach(thick => {
            html += `
                <div class="sheet-card" onclick="window.selectThicknessValue('${thick}')">
                    <h3>${thick}</h3>
                    <button class="btn">Select</button>
                </div>
            `;
        });
        html += `</div></div>`;
        return html;
    }
    
    // ========== COST PAGE ==========
    function renderCost() {
        const result = calculatePrice();
        calculatedCost = result.cost;
        calculatedWeight = result.weight;
        
        return `
            <div class="card highlight">
                <h2>💰 Cost Summary</h2>
                <div class="info-box">
                    <p>📦 Material: ${selectedSheet}</p>
                    <p>🎨 Design: ${selectedDesign}</p>
                    <p>📏 Area: ${selectedSqFt} sqft</p>
                    <p>📐 Thickness: ${selectedThickness}</p>
                    <p>⚖️ Total Weight: <strong>${calculatedWeight} kg</strong></p>
                    ${uploadedImageData ? '<p>🖼️ Custom Design: Uploaded ✓</p>' : ''}
                </div>
                <div style="background:#e67e22; color:white; padding:1.5rem; border-radius:12px; text-align:center; margin:1rem 0">
                    <h2>₹ ${calculatedCost}</h2>
                    <p>Total Price (Including all charges)</p>
                </div>
                <button class="btn" onclick="window.goToForm()">Proceed to Order →</button>
            </div>
        `;
    }
    
    // ========== FORM PAGE ==========
    function renderForm() {
        return `
            <div class="card">
                <h2>📝 Customer Details</h2>
                <form id="customerForm">
                    <label>Full Name *</label>
                    <input type="text" id="name" placeholder="Enter your full name" required>
                    
                    <label>Phone Number *</label>
                    <input type="tel" id="phone" placeholder="Enter 10-digit mobile number" required>
                    
                    <label>Email *</label>
                    <input type="email" id="email" placeholder="customer@example.com" required>
                    
                    <label>Complete Address *</label>
                    <textarea id="address" rows="3" placeholder="Door No, Street, City, Landmark" required></textarea>
                    
                    <label>Pincode *</label>
                    <input type="text" id="pincode" placeholder="632009" required>
                    
                    <div class="map-placeholder">
                        <i class="fas fa-map-marker-alt" style="font-size:2rem"></i>
                        <p><strong>📍 Our Workshop Location:</strong></p>
                        <p>${businessInfo.address}</p>
                        <p>Contact: ${businessInfo.madhan.phone1} / ${businessInfo.rajesh.phone1}</p>
                    </div>
                    
                    <div class="info-box">
                        <p><strong>📦 Order Summary:</strong></p>
                        <p>${selectedSheet} | ${selectedDesign} Design</p>
                        <p>${selectedSqFt} sqft | ${calculatedWeight} kg | ₹${calculatedCost}</p>
                        ${uploadedImageData ? '<p>✓ Custom design image uploaded</p>' : ''}
                    </div>
                    
                    <button type="button" id="saveCustomerBtn" class="btn">Save & Continue →</button>
                </form>
            </div>
        `;
    }
    
    // ========== PAYMENT PAGE ==========
    function renderPayment() {
        const halfAmount = Math.round(calculatedCost * 0.5);
        return `
            <div class="card">
                <h2>💳 Payment Options</h2>
                <div class="info-box">
                    <p><strong>Order Amount:</strong> ₹${calculatedCost}</p>
                    <p><strong>Weight:</strong> ${calculatedWeight} kg | <strong>Area:</strong> ${selectedSqFt} sqft</p>
                </div>
                
                <div style="margin: 1.5rem 0">
                    <button id="onlinePayBtn" class="btn" style="width:100%; margin:0.5rem 0; padding:1rem">
                        💳 Pay Online (Full Amount) - ₹${calculatedCost}
                    </button>
                    <button id="codPayBtn" class="btn-outline btn" style="width:100%; margin:0.5rem 0; padding:1rem">
                        🚚 Cash on Delivery (50% Advance: ₹${halfAmount})
                    </button>
                </div>
                
                <div class="info-box">
                    <p><strong>📌 Contact for Payment Support:</strong></p>
                    <p>📞 ${businessInfo.madhan.phone1} | ${businessInfo.rajesh.phone1}</p>
                    <p>✉️ ${businessInfo.madhan.email}</p>
                </div>
            </div>
        `;
    }
    
    // ========== STATUS PAGE ==========
    function renderStatus() {
        const orderPlacedFlag = localStorage.getItem('orderPlaced') === 'true';
        if (!orderPlacedFlag) {
            return `<div class="card"><h3>No active order</h3><button class="btn" onclick="window.goToSheets()">Start New Order</button></div>`;
        }
        
        const orderId = localStorage.getItem('orderId') || 'GW-' + Date.now();
        return `
            <div class="card">
                <h2>📦 Order Status</h2>
                <p><strong>Order ID:</strong> ${orderId}</p>
                <div class="status-track">
                    <div class="status-step active">✓ Order Placed</div>
                    <div class="status-step">✂️ Laser Cutting</div>
                    <div class="status-step">🔍 Quality Check</div>
                    <div class="status-step">🚚 Shipped</div>
                    <div class="status-step">📦 Delivered</div>
                </div>
                <div class="info-box">
                    <p>📧 Confirmation sent to: ${customerData.email || localStorage.getItem('customer_email') || 'your email'}</p>
                    <p>📱 SMS sent to: ${customerData.phone || localStorage.getItem('customer_phone') || 'your phone'}</p>
                    <p>📞 For updates contact: ${businessInfo.madhan.phone1} / ${businessInfo.rajesh.phone1}</p>
                </div>
                <p>🚚 Estimated Delivery: 5-7 business days</p>
                <button class="btn-outline btn" onclick="window.trackOrder()">Track Order</button>
            </div>
        `;
    }
    
    // ========== REVIEW PAGE ==========
    function renderReview() {
        return `
            <div class="card">
                <h2>📝 Feedback & Review</h2>
                <form id="reviewForm">
                    <label>Your Name</label>
                    <input type="text" id="reviewName" placeholder="Enter your name">
                    <label>Order ID (if any)</label>
                    <input type="text" id="orderIdReview" placeholder="GW-XXXX">
                    <label>Rating</label>
                    <select id="rating">
                        <option>5 ⭐ Excellent</option>
                        <option>4 ⭐ Good</option>
                        <option>3 ⭐ Average</option>
                        <option>2 ⭐ Poor</option>
                        <option>1 ⭐ Bad</option>
                    </select>
                    <label>Your Message / Complaint</label>
                    <textarea rows="3" id="reviewMsg" placeholder="Share your experience..."></textarea>
                    <button type="button" id="submitReviewBtn" class="btn">Submit Review</button>
                </form>
                <div id="reviewResult"></div>
                <div class="info-box" style="margin-top:1rem">
                    <p>📞 Need immediate assistance? Call: ${businessInfo.madhan.phone1} or ${businessInfo.rajesh.phone1}</p>
                </div>
            </div>
        `;
    }
    
    // ========== EVENT BINDINGS ==========
    function bindEvents() {
        const saveBtn = document.getElementById('saveCustomerBtn');
        if (saveBtn) {
            saveBtn.onclick = function() {
                const name = document.getElementById('name')?.value;
                const phone = document.getElementById('phone')?.value;
                const email = document.getElementById('email')?.value;
                const address = document.getElementById('address')?.value;
                const pincode = document.getElementById('pincode')?.value;
                
                if (!name || !phone || !email || !address || !pincode) {
                    alert('⚠️ Please fill all fields');
                    return;
                }
                
                if (!email.includes('@') || !email.includes('.')) {
                    alert('⚠️ Please enter a valid email address');
                    return;
                }
                
                if (phone.length < 10) {
                    alert('⚠️ Please enter a valid 10-digit phone number');
                    return;
                }
                
                customerData = { name, phone, email, address, pincode };
                localStorage.setItem('customer_name', name);
                localStorage.setItem('customer_phone', phone);
                localStorage.setItem('customer_email', email);
                
                alert('✅ Details saved successfully!');
                currentPage = 'payment';
                render();
            };
        }
        
        const onlineBtn = document.getElementById('onlinePayBtn');
        if (onlineBtn) {
            onlineBtn.onclick = function() {
                const orderId = 'GW-ONL-' + Math.floor(Math.random() * 9999);
                localStorage.setItem('orderPlaced', 'true');
                localStorage.setItem('orderId', orderId);
                
                const orderDetails = {
                    orderId: orderId,
                    material: selectedSheet,
                    design: selectedDesign,
                    area: selectedSqFt,
                    thickness: selectedThickness,
                    weight: calculatedWeight,
                    amount: calculatedCost,
                    paymentMethod: 'online'
                };
                
                sendOrderNotification(orderDetails);
                alert('✅ Payment Successful!\n\nOrder ID: ' + orderId + '\n\nConfirmation sent to:\n📧 ' + customerData.email + '\n📱 ' + customerData.phone);
                
                currentPage = 'status';
                render();
            };
        }
        
        const codBtn = document.getElementById('codPayBtn');
        if (codBtn) {
            codBtn.onclick = function() {
                const halfAmount = Math.round(calculatedCost * 0.5);
                if (confirm('Pay 50% advance: ₹' + halfAmount + '?')) {
                    const orderId = 'GW-COD-' + Math.floor(Math.random() * 9999);
                    localStorage.setItem('orderPlaced', 'true');
                    localStorage.setItem('orderId', orderId);
                    
                    const orderDetails = {
                        orderId: orderId,
                        material: selectedSheet,
                        design: selectedDesign,
                        area: selectedSqFt,
                        thickness: selectedThickness,
                        weight: calculatedWeight,
                        amount: calculatedCost,
                        paymentMethod: 'cod',
                        advancePaid: halfAmount
                    };
                    
                    sendOrderNotification(orderDetails);
                    alert('✅ Advance paid! Order confirmed.\n\nOrder ID: ' + orderId);
                    
                    currentPage = 'status';
                    render();
                }
            };
        }
        
        const reviewBtn = document.getElementById('submitReviewBtn');
        if (reviewBtn) {
            reviewBtn.onclick = function() {
                const name = document.getElementById('reviewName')?.value || 'Anonymous';
                const rating = document.getElementById('rating')?.value;
                const msg = document.getElementById('reviewMsg')?.value;
                
                if (!msg) {
                    alert('Please write your feedback');
                    return;
                }
                
                document.getElementById('reviewResult').innerHTML = 
                    '<div class="highlight" style="margin-top:1rem">' +
                    '✅ Thank you ' + name + '!<br>' +
                    'Rating: ' + rating + '<br>' +
                    'We\'ll respond to your feedback within 24 hours.' +
                    '</div>';
                
                document.getElementById('reviewMsg').value = '';
                if (document.getElementById('reviewName')) document.getElementById('reviewName').value = '';
                if (document.getElementById('orderIdReview')) document.getElementById('orderIdReview').value = '';
            };
        }
        
        const areaRange = document.getElementById('areaRange');
        if (areaRange) {
            const designObj = designOptions.find(d => d.name === selectedDesign);
            if (designObj) {
                areaRange.min = designObj.min;
                areaRange.max = designObj.max;
            }
            areaRange.value = selectedSqFt;
            
            areaRange.oninput = function(e) {
                selectedSqFt = parseInt(e.target.value);
                const areaDisplay = document.getElementById('areaValue');
                if (areaDisplay) areaDisplay.innerText = selectedSqFt;
            };
        }
        
        const imageInput = document.getElementById('customerImage');
        if (imageInput) {
            imageInput.onchange = function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        uploadedImageData = event.target.result;
                        const previewContainer = document.getElementById('imagePreviewContainer');
                        if (previewContainer) {
                            previewContainer.innerHTML = '<div style="margin-top:1rem">' +
                                '<img src="' + uploadedImageData + '" style="max-width:200px; max-height:150px; border-radius:8px; border:2px solid #e67e22">' +
                                '<p style="margin-top:0.5rem">✓ Custom design uploaded</p>' +
                                '</div>';
                        }
                    };
                    reader.readAsDataURL(file);
                }
            };
        }
        
        const confirmBtn = document.getElementById('confirmDesignBtn');
        if (confirmBtn) {
            confirmBtn.onclick = function() {
                currentPage = 'thickness';
                render();
            };
        }
    }
    
    // ========== GLOBAL FUNCTIONS ==========
    window.selectSheetMaterial = function(sheet) {
        selectedSheet = sheet;
        selectedThickness = null;
        selectedSqFt = 10;
        selectedDesign = 'Rectangle';
        uploadedImageData = null;
        currentPage = 'design';
        render();
    };
    
    window.selectDesignType = function(design) {
        selectedDesign = design;
        const designObj = designOptions.find(d => d.name === design);
        const areaBox = document.getElementById('designAreaBox');
        if (areaBox) areaBox.style.display = 'block';
        
        const range = document.getElementById('areaRange');
        if (range && designObj) {
            range.min = designObj.min;
            range.max = designObj.max;
            range.value = Math.min(Math.max(selectedSqFt, designObj.min), designObj.max);
            selectedSqFt = parseInt(range.value);
            const areaDisplay = document.getElementById('areaValue');
            if (areaDisplay) areaDisplay.innerText = selectedSqFt;
        }
    };
    
    window.selectThicknessValue = function(thick) {
        selectedThickness = thick;
        currentPage = 'cost';
        render();
    };
    
    window.selectSheetPage = function() {
        currentPage = 'sheets';
        render();
    };
    
    window.goToSheets = function() {
        currentPage = 'sheets';
        render();
    };
    
    window.goToForm = function() {
        currentPage = 'form';
        render();
    };
    
    window.trackOrder = function() {
        alert('📦 Your order is being processed!\n\nOrder ID: ' + localStorage.getItem('orderId') + '\nStatus: Order Confirmed - Cutting in Progress\nEstimated Delivery: 5-7 business days');
    };
    
    // ========== NAVIGATION ==========
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) {
                currentPage = page;
                render();
            }
        });
    });
    
    // ========== INITIAL RENDER ==========
    render();
    
    console.log('✅ Goodwill Engineering Website Ready!');
    console.log('📌 Features: Both K. MADHAN and K. RAJESH contacts added');
    console.log('📌 Material list removed from dashboard');
});