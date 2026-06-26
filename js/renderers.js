// ============================================================
// renderers.js — all renderXxx() page functions
// ============================================================

const renderers = {

    renderHome() {
        const approvedItems = app.items.filter(i => i.status === 'approved');
        const recentItems = approvedItems.slice(0, 5);

        return `
            <div class="hero card">
                <div class="hero-content">
                    <div style="display: inline-flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.15); 
                        padding: 0.5rem 1.25rem; border-radius: 2rem; margin-bottom: 1.5rem;
                        border: 2px solid rgba(255,255,255,0.3);">
                        <span style="font-size: 1.5rem;">🏰</span>
                        <span style="font-size: 1.1rem; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;">KnightTrack</span>
                    </div>
                    <h1 style="font-size: 3rem; margin-bottom: 0.5rem;">Creekside's Lost & Found</h1>
                    <p style="font-size: 1rem; opacity: 0.8; margin-bottom: 0.5rem;">Powered by KnightTrack — Creekside High School</p>
                    <p style="font-size: 1.3rem; margin-bottom: 2.5rem; opacity: 0.95;">Help reunite lost items with their owners</p>
                    <div class="hero-buttons">
                        <button class="btn btn-secondary" onclick="app.navigate('submit')" aria-label="Report a found item">
                            ➕ Report Found Item
                        </button>
                        <button class="btn btn-primary" onclick="app.navigate('items')" aria-label="Search for lost items">
                            🔍 Search Items
                        </button>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-3 mb-4">
                <div class="card feature-card card-hover" onclick="app.navigate('submit')" role="button" tabindex="0" onkeypress="if(event.key==='Enter') app.navigate('submit')" aria-label="Navigate to report found item page">
                    <div class="feature-icon blue" aria-hidden="true">📤</div>
                    <h3>Report Found Items</h3>
                    <p>Found something? Submit it here with photos and detailed descriptions to help identify the owner.</p>
                </div>
                <div class="card feature-card card-hover" onclick="app.navigate('items')" role="button" tabindex="0" onkeypress="if(event.key==='Enter') app.navigate('items')" aria-label="Navigate to search lost items page">
                    <div class="feature-icon green" aria-hidden="true">🔍</div>
                    <h3>Search Lost Items</h3>
                    <p>Browse and search through all reported items using our advanced filtering system.</p>
                </div>
                <div class="card feature-card card-hover" onclick="app.navigate('my-claims')" role="button" tabindex="0" onkeypress="if(event.key==='Enter') app.navigate('my-claims')" aria-label="Navigate to my claims page">
                    <div class="feature-icon purple" aria-hidden="true">✉️</div>
                    <h3>Claim Your Item</h3>
                    <p>Found your lost item? Submit a claim with identifying details for verification.</p>
                </div>
            </div>

            <div class="card card-body">
                <h2 class="mb-2">📋 Recent Items</h2>
                ${recentItems.length === 0 ? `
                    <div class="empty-state">
                        <div class="empty-icon" aria-hidden="true">📦</div>
                        <p>No items reported yet. Be the first to help!</p>
                    </div>
                ` : recentItems.map(item => `
                    <div class="recent-item">
                        <div>
                            <div style="font-weight: 700; font-size: 1.125rem; color: var(--gray-900);">${item.itemName}</div>
                            <div style="font-size: 0.95rem; color: var(--gray-600); margin-top: 0.25rem;">
                                📍 ${item.location} • 📅 ${item.date}
                            </div>
                        </div>
                        <button class="btn btn-primary btn-sm" onclick="app.navigate('items')" aria-label="View ${item.itemName}">
                            View Details
                        </button>
                    </div>
                `).join('')}
            </div>

            <div class="info-banner">
                <h3>📖 How It Works</h3>
                <ol>
                    <li><strong>Find an item?</strong> Report it with details and photos</li>
                    <li><strong>Lost something?</strong> Search through reported items</li>
                    <li><strong>See your item?</strong> Submit a claim with identifying information</li>
                    <li><strong>Admin reviews</strong> and approves legitimate claims</li>
                    <li><strong>Retrieve your item</strong> from the school office</li>
                </ol>
            </div>
        `;
    },

    renderDocs() {
        return `
            <div class="card" style="max-width: 60rem; margin: 0 auto;">
                <div class="card-body">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <h1 style="font-size: 2.5rem; font-weight: 900; margin: 0;">KnightTrack Documentation</h1>
                        <button class="btn btn-secondary" onclick="app.navigate('home')">← Back to Home</button>
                    </div>

                    <div style="background: var(--gray-50); border: 2px solid var(--gray-300); border-radius: 0.75rem; 
                        padding: 2rem; max-height: 500px; overflow-y: auto; margin-bottom: 2rem;
                        box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);">
                        
                        <h2 style="color: var(--primary); font-size: 1.75rem; font-weight: 800; margin-top: 0;">Welcome!</h2>
                        
                        <p style="line-height: 1.8; color: var(--gray-700); margin-bottom: 1.5rem;">
                            KnightTrack, Creekside High School's Lost & Found System, is designed to help students and staff quickly report, locate, and claim lost items.
                        </p>

                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; color: var(--gray-800);">Getting Started</h3>
                        <p style="line-height: 1.8; color: var(--gray-700);">
                            To use this system, simply navigate to the appropriate section using the navigation menu at the top.
                            Students can report found items, search for lost items, and submit claims.
                        </p>

                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; color: var(--gray-800);">How to Report Items</h3>
                        <p style="line-height: 1.8; color: var(--gray-700);">
                            Click the "Report" button in the navigation menu and fill out the form with item details.
                            You can optionally upload a photo to help identify the item.
                        </p>

                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; color: var(--gray-800);">How to Claim Items</h3>
                        <p style="line-height: 1.8; color: var(--gray-700);">
                            Browse the items in the Search section. If you find your item, click "Claim This Item" and
                            provide verification details. An administrator will review your claim.
                        </p>

                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; color: var(--gray-800);">Admin Access</h3>
                        <p style="line-height: 1.8; color: var(--gray-700);">
                            Administrators can approve items and claims through the Admin panel. The default password
                            is displayed on the login page.
                        </p>

                        <h3 style="font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; color: var(--gray-800);">Advanced Features</h3>
                        <ul style="line-height: 1.8; color: var(--gray-700); padding-left: 1.5rem;">
                            <li>QR Code generation for physical posters</li>
                            <li>Duplicate item detection</li>
                            <li>Email notification templates</li>
                            <li>Activity logging and analytics</li>
                            <li>Data import/export for backups</li>
                        </ul>

                        <div style="background: linear-gradient(135deg, var(--primary-light) 0%, #93c5fd 100%); 
                            padding: 1.5rem; border-radius: 0.5rem; margin-top: 2rem; border-left: 4px solid var(--primary);">
                            <p style="font-size: 0.875rem; margin: 0; color: #1e3a8a;">
                                <strong>Built with accessibility and user experience in mind.</strong> 
                            </p>
                        </div>

                        <div style="margin-top: 3rem; padding-top: 2rem; border-top: 2px solid var(--gray-300);">
                            <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--gray-800); margin-bottom: 1rem;">References & Citations</h3>
                            <div style="font-size: 0.875rem; line-height: 2; color: var(--gray-700);">
                                <p style="margin: 0.75rem 0;"><strong>[1]</strong> Mozilla Developer Network. (2024). <em>localStorage Web API Documentation</em>. Retrieved from https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage</p>
                                <p style="margin: 0.75rem 0;"><strong>[2]</strong> QRCode.js Library. (2024). <em>JavaScript QR Code Generation</em>. Retrieved from https://github.com/davidshimjs/qrcodejs</p>
                                <p style="margin: 0.75rem 0;"><strong>[3]</strong> W3C. (2024). <em>HTML5 Canvas API Specification</em>. Retrieved from https://www.w3.org/TR/2dcontext/</p>
                                <p style="margin: 0.75rem 0;"><strong>[4]</strong> Google Developers. (2024). <em>Web Performance Best Practices</em>. Retrieved from https://developers.google.com/web/fundamentals/performance</p>
                                <p style="margin: 0.75rem 0;"><strong>[5]</strong> Nielsen Norman Group. (2024). <em>Usability Heuristics for User Interface Design</em>. Retrieved from https://www.nngroup.com/articles/ten-usability-heuristics/</p>
                                <p style="margin: 0.75rem 0;"><strong>[6]</strong> MDN Web Docs. (2024). <em>JavaScript Promise API</em>. Retrieved from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise</p>
                                <p style="margin: 0.75rem 0;"><strong>[7]</strong> Web Accessibility Initiative. (2024). <em>ARIA Authoring Practices Guide</em>. Retrieved from https://www.w3.org/WAI/ARIA/apg/</p>
                                <p style="margin: 0.75rem 0;"><strong>[8]</strong> Google. (2024). <em>Material Design Guidelines</em>. Retrieved from https://material.io/design</p>
                            </div>
                        </div>
                    </div>

                    <div style="text-align: center; padding: 2rem; border-top: 2px solid var(--gray-300);">
                        <p style="font-size: 1.125rem; font-weight: 600; color: var(--gray-700); margin-bottom: 1rem;">View Complete Source Code</p>
                        <a href="https://github.com/kaly03/lost-and-found-web" target="_blank" rel="noopener noreferrer"
                           style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 1rem 2rem; 
                           background: linear-gradient(135deg, #24292e 0%, #000000 100%); color: white; 
                           text-decoration: none; border-radius: 0.75rem; font-weight: 700; font-size: 1.125rem;
                           box-shadow: var(--shadow-lg); transition: all 0.3s;"
                           onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 20px 25px -5px rgba(0,0,0,0.3)'"
                           onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='var(--shadow-lg)'">
                            <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                            </svg>
                            Source Code
                        </a>
                        <p style="font-size: 0.875rem; color: var(--gray-500); margin-top: 1rem;">Click to view the complete source code on GitHub</p>
                    </div>
                </div>
            </div>
        `;
    },

    renderMyClaims() {
        if (!app.currentUserEmail || !app.currentStudentId) {
            return `
                <div class="card" style="max-width: 40rem; margin: 0 auto;">
                    <div class="card-body">
                        <h2 class="mb-2" style="font-size: 2rem; font-weight: 800; text-align: center;">📋 My Claims</h2>
                        <p style="color: var(--gray-600); margin-bottom: 2rem; text-align: center;">Enter your email and student ID to view your claims</p>
                        <div class="form-group">
                            <label for="emailInput" class="form-label">Email Address <span class="required">*</span></label>
                            <input type="email" id="emailInput" class="form-input" placeholder="student@school.edu" value="${app.currentUserEmail}" required aria-label="Enter your email address">
                        </div>
                        <div class="form-group">
                            <label for="studentIdInput" class="form-label">Student ID <span class="required">*</span></label>
                            <input type="text" id="studentIdInput" class="form-input" placeholder="123456" value="${app.currentStudentId}" required aria-label="Enter your student ID">
                        </div>
                        <button class="btn btn-primary" onclick="app.setUserCredentials()" style="width: 100%; margin-top: 1rem;">
                            📧 View My Claims
                        </button>
                        <div class="info-banner" style="margin-top: 1.5rem;">
                            <p style="font-size: 0.875rem; margin: 0;">🔐 <strong>Security:</strong> Both email and student ID must match to view claims.</p>
                        </div>
                    </div>
                </div>
            `;
        }

        const myClaims = app.userClaims.filter(claim =>
            claim.email && claim.email.toLowerCase() === app.currentUserEmail.toLowerCase() &&
            claim.studentId && claim.studentId === app.currentStudentId
        );

        return `
            <div class="card" style="max-width: 60rem; margin: 0 auto;">
                <div class="card-body">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <div>
                            <h2 class="mb-2" style="font-size: 2rem; font-weight: 800;">📋 My Claims</h2>
                            <p style="color: var(--gray-600); margin: 0;">Viewing claims for: <strong>${app.currentUserEmail}</strong> (ID: ${app.currentStudentId})</p>
                        </div>
                        <button class="btn btn-outline" onclick="app.changeCredentials()" style="min-width: 180px;">🔄 Change Login</button>
                    </div>
                    ${myClaims.length === 0 ? `
                        <div class="empty-state">
                            <div class="empty-icon" aria-hidden="true">📋</div>
                            <p>No claims found for this email</p>
                            <p style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--gray-500);">Browse items and submit a claim to get started</p>
                            <button class="btn btn-primary" onclick="app.navigate('items')" style="margin-top: 1.5rem;">🔍 Search Items</button>
                        </div>
                    ` : `
                        <table class="claims-table">
                            <thead>
                                <tr>
                                    <th>Item Name</th>
                                    <th>Submitted Date</th>
                                    <th>Status</th>
                                    <th>Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${myClaims.map(claim => {
                                    const daysSince = Math.floor((new Date() - new Date(claim.submittedDate)) / (1000 * 60 * 60 * 24));
                                    let statusMessage = '';
                                    if (claim.status === 'Pending') {
                                        statusMessage = daysSince === 0 ? '⏳ Submitted today - Admin will review soon'
                                            : daysSince === 1 ? '⏳ Submitted yesterday - Admin reviewing...'
                                            : `⏳ Submitted ${daysSince} days ago - Under review`;
                                    } else if (claim.status === 'Approved') {
                                        statusMessage = '✅ Claim approved! Contact school office to retrieve your item.';
                                    } else if (claim.status === 'Rejected') {
                                        statusMessage = '❌ Claim was not approved. Contact admin if you have questions.';
                                    } else if (claim.status === 'Reunited') {
                                        statusMessage = '🎉 Item successfully reunited! Thank you for using Lost & Found.';
                                    }
                                    return `
                                        <tr>
                                            <td style="font-weight: 700;">${claim.itemName}</td>
                                            <td>${new Date(claim.submittedDate).toLocaleDateString()}</td>
                                            <td><span class="claim-status-badge status-${claim.status.toLowerCase()}">${claim.status}</span></td>
                                            <td style="font-size: 0.875rem; color: var(--gray-600); line-height: 1.6;">
                                                ${statusMessage}
                                                ${claim.status === 'Approved' ? `
                                                    <button class="btn btn-success" 
                                                        style="font-size: 0.75rem; padding: 0.35rem 0.75rem; margin-top: 0.5rem;"
                                                        onclick="app.markAsReunited(${claim.id})">
                                                        🎉 I Got My Item!
                                                    </button>
                                                ` : ''}
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },

    renderItems() {
        const approvedItems = app.items.filter(i => i.status === 'approved');
        return `
            <div class="card card-body mb-2">
                <h2 class="mb-2">🔍 Search Lost Items</h2>
                <div class="search-container">
                    <div class="search-wrapper">
                        <span class="search-icon" aria-hidden="true">🔍</span>
                        <input type="search" id="searchInput" class="form-input search-input" 
                            placeholder="Search by name, description, or location..."
                            aria-label="Search items by name, description, or location">
                    </div>
                    <select id="categoryFilter" class="form-select" style="width: auto;" aria-label="Filter items by category">
                        <option value="all">All Categories</option>
                        ${app.CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                </div>
                <p style="font-size: 0.95rem; color: var(--gray-600);" id="itemCount" role="status" aria-live="polite">
                    Showing ${approvedItems.length} ${approvedItems.length === 1 ? 'item' : 'items'}
                </p>
            </div>
            <div id="itemsContainer" class="items-grid" style="margin-bottom: 2rem;">
                ${approvedItems.length === 0 ? `
                    <div class="card empty-state" style="grid-column: 1 / -1;">
                        <div class="empty-icon" aria-hidden="true">📦</div>
                        <p>No items found matching your criteria</p>
                        <p style="margin-top: 0.5rem; font-size: 0.875rem;">Try adjusting your search or filters</p>
                    </div>
                ` : approvedItems.map(item => renderers.renderItemCard(item)).join('')}
            </div>
        `;
    },

    renderItemCard(item) {
        const similarItems = app.findSimilarItems(item);
        const colors = app.CATEGORY_COLORS[item.category] || app.CATEGORY_COLORS['Other'];
        return `
            <article class="item-card card-hover" data-item-id="${item.id}" aria-label="${item.itemName}">
                ${item.image ? `
                    <div class="item-image-wrapper">
                        <img src="${item.image}" alt="Photo of ${item.itemName}" class="item-image">
                    </div>
                ` : ''}
                <div class="item-content">
                    <div class="item-header">
                        <h3 class="item-title">${item.itemName}</h3>
                        <span class="item-category" aria-label="Category: ${item.category}" 
                            style="background: ${colors.bg}; color: ${colors.text};">
                            ${colors.icon} ${item.category}
                        </span>
                    </div>
                    ${similarItems.length > 0 ? `
                        <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); 
                            padding: 0.75rem; border-radius: 0.5rem; margin-bottom: 1rem; 
                            border-left: 3px solid var(--warning); font-size: 0.875rem; font-weight: 600;">
                            🔍 ${similarItems.length} similar ${similarItems.length === 1 ? 'item' : 'items'} found
                        </div>
                    ` : ''}
                    <p class="item-description">${item.description}</p>
                    <div class="item-details">
                        <p><strong>📍 Location:</strong> ${item.location}</p>
                        <p><strong>📅 Date Found:</strong> ${item.date}</p>
                    </div>
                    <button class="btn btn-secondary" style="width: 100%; margin-bottom: 0.75rem;" onclick="app.showQRCode(${item.id})" 
                        aria-label="Generate QR code for ${item.itemName}">
                        📱 Generate QR Code Poster
                    </button>
                    <button class="btn btn-primary" style="width: 100%;" onclick="app.showClaimModal(${item.id})" 
                        aria-label="Claim ${item.itemName}">
                        🎯 Claim This Item
                    </button>
                </div>
            </article>
        `;
    },

    renderSubmit() {
        return `
            <div class="card" style="max-width: 50rem; margin: 0 auto;">
                <div class="card-body">
                    <h2 class="mb-2" style="font-size: 2rem; font-weight: 800;">📝 Report Found Item</h2>
                    <p style="color: var(--gray-600); margin-bottom: 2rem;">Help reunite someone with their lost item by providing detailed information.</p>
                    <form id="submitForm">
                        <div class="form-group">
                            <label for="itemName" class="form-label">Item Name <span class="required">*</span></label>
                            <input type="text" id="itemName" class="form-input" required placeholder="e.g., Blue backpack with logo" aria-required="true">
                        </div>
                        <div class="form-group">
                            <label for="category" class="form-label">Category <span class="required">*</span></label>
                            <select id="category" class="form-select" required aria-required="true">
                                <option value="">Select a category</option>
                                ${app.CATEGORIES.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="location" class="form-label">Location Found <span class="required">*</span></label>
                            <input type="text" id="location" class="form-input" required placeholder="e.g., Cafeteria, Gym, Near Library" aria-required="true">
                            <p class="help-text">Be as specific as possible to help the owner identify the location</p>
                        </div>
                        <div class="form-group">
                            <label for="date" class="form-label">Date Found <span class="required">*</span></label>
                            <input type="date" id="date" class="form-input" required aria-required="true">
                        </div>
                        <div class="form-group">
                            <label for="description" class="form-label">Description <span class="required">*</span></label>
                            <textarea id="description" class="form-textarea" required maxlength="500"
                                oninput="app.updateCharCount(this)"
                                placeholder="Describe the item in detail: color, size, brand, unique features, contents, condition, etc."
                                aria-required="true"></textarea>
                            <p class="help-text">The more details you provide, the easier it is to identify the rightful owner</p>
                            <p class="char-counter" id="charCounter">0/500 characters</p>
                        </div>
                        <div class="form-group">
                            <label for="itemImage" class="form-label">Upload Photo (Optional but recommended)</label>
                            <input type="file" id="itemImage" accept="image/*" onchange="app.handleImageUpload(event)" class="form-input" aria-label="Upload a photo of the found item">
                            <p class="help-text">📸 Maximum file size: 5MB • Accepted formats: JPG, PNG, GIF</p>
                            <div id="imagePreview" class="hidden image-preview-container">
                                <img id="previewImg" style="max-width: 400px; width: 100%;" alt="Preview of uploaded item photo">
                                <button type="button" class="remove-image-btn" onclick="app.removeImage()" aria-label="Remove uploaded image">✕</button>
                            </div>
                        </div>
                        <fieldset style="border: 2px solid var(--gray-200); border-radius: 1rem; padding: 1.5rem; margin-top: 2rem;">
                            <legend style="font-weight: 700; padding: 0 0.5rem; color: var(--gray-900); font-size: 1.125rem;">👤 Your Information</legend>
                            <div class="form-group">
                                <label for="finderName" class="form-label">Your Name <span class="required">*</span></label>
                                <input type="text" id="finderName" class="form-input" required placeholder="First and Last Name" aria-required="true">
                            </div>
                            <div class="form-group">
                                <label for="finderContact" class="form-label">Contact Email <span class="required">*</span></label>
                                <input type="email" id="finderContact" class="form-input" required placeholder="your.email@school.edu" aria-required="true">
                                <p class="help-text">We'll use this to contact you about the item and potential claims</p>
                            </div>
                        </fieldset>
                        <div class="flex gap-2 flex-wrap" style="margin-top: 2rem;">
                            <button type="submit" class="btn btn-primary" style="flex: 1;" aria-label="Submit found item report">✓ Submit Item Report</button>
                            <button type="button" class="btn btn-outline" onclick="app.navigate('home')" aria-label="Cancel and return to home">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    },

    renderAdminLogin() {
        return `
            <div style="max-width: 30rem; margin: 3rem auto;">
                <div class="card card-body">
                    <div class="text-center mb-4">
                        <div style="width: 6rem; height: 6rem; background: linear-gradient(135deg, var(--primary-light) 0%, #93c5fd 100%); 
                            border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; 
                            font-size: 3rem; box-shadow: var(--shadow-xl);">🛡️</div>
                        <h2 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 0.75rem;">Admin Access</h2>
                        <p style="color: var(--gray-600); font-size: 1.05rem;">Sign in to access the KnightTrack admin dashboard</p>
                    </div>
                    <form id="adminLoginForm">
                        <div class="form-group">
                            <label for="adminUsername" class="form-label">Username</label>
                            <input type="text" id="adminUsername" class="form-input" placeholder="Enter your username" required>
                        </div>
                        <div class="form-group">
                            <label for="adminPassword" class="form-label">Password</label>
                            <div style="position: relative;">
                                <input type="password" id="adminPassword" class="form-input" placeholder="Enter your password" required>
                                <button type="button" id="togglePassword"
                                    style="position: absolute; right: 1rem; top: 50%; transform: translateY(-50%); 
                                    background: none; border: none; cursor: pointer; font-size: 0.875rem; 
                                    color: var(--primary); font-weight: 600; text-decoration: underline;"
                                    onclick="app.togglePasswordVisibility()">Show</button>
                            </div>
                            <div id="loginError" class="hidden" style="color: var(--danger); font-size: 0.95rem; margin-top: 0.75rem; 
                                padding: 0.75rem; background: var(--danger-light); border-radius: 0.5rem; font-weight: 600;" role="alert">
                                ⚠️ Incorrect username or password. Please try again.
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-bottom: 1.5rem;">
                            🔒 Login to Admin Panel
                        </button>
                        <div style="background: linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%); 
                            padding: 1.25rem; border-radius: 1rem; border: 2px solid var(--gray-200);">
                            <p style="font-size: 0.875rem; font-weight: 700; color: var(--gray-700); text-align: center; margin-bottom: 0.75rem;">
                                🔐 Demo Credentials
                            </p>
                            <div style="display: flex; justify-content: space-between; background: white; padding: 0.75rem 1rem; border-radius: 0.5rem; font-family: monospace; font-size: 0.9rem; font-weight: 600;">
                                <span>Username: <span style="color: var(--primary);">admin</span></span>
                                <span>Password: <span style="color: var(--primary);">admin123</span></span>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        `;
    },

    renderAdmin() {
        return renderers.renderAdminFull(app.activeAdminTab || 'pending');
    },

    renderAdminFull(tab) {
        const pendingItems    = app.items.filter(i => i.status === 'pending');
        const approvedItems   = app.items.filter(i => i.status === 'approved');
        const itemsWithClaims = approvedItems.filter(i => i.claims && i.claims.length > 0);

        const tabs = [
            { id: 'pending',   label: '⏳ Pending'   },
            { id: 'approved',  label: '✅ Approved'  },
            { id: 'claims',    label: '📧 Claims'    },
            { id: 'analytics', label: '📊 Analytics' },
            { id: 'data',      label: '💾 Data'      },
        ];

        let tabContent = '';

        if (tab === 'pending') {
            tabContent = pendingItems.length === 0 ? `
                <div class="card empty-state">
                    <div class="empty-icon">✅</div>
                    <p style="font-size: 1.125rem;">No pending items — all caught up!</p>
                </div>
            ` : pendingItems.map(item => `
                <div class="admin-item-card">
                    <div style="display: flex; gap: 1.5rem; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 280px;">
                            <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.75rem;">${item.itemName}</h3>
                            <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 0.75rem; font-size: 0.9rem; color: var(--gray-600);">
                                <span>📂 ${item.category}</span>
                                <span>📍 ${item.location}</span>
                                <span>📅 ${item.date}</span>
                            </div>
                            <div style="background: var(--gray-50); padding: 1rem; border-radius: 0.75rem; margin-bottom: 0.75rem; border: 2px solid var(--gray-200);">
                                <p style="font-size: 0.9rem; color: var(--gray-700); line-height: 1.6;">${item.description}</p>
                            </div>
                            <p style="font-size: 0.875rem; color: var(--gray-500);">👤 ${item.finderName} — ${item.finderContact}</p>
                            ${item.image ? `<img src="${item.image}" alt="Photo" style="max-width: 280px; width: 100%; border-radius: 0.75rem; margin-top: 0.75rem; box-shadow: var(--shadow);">` : ''}
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 0.75rem; min-width: 150px;">
                            <button class="btn btn-success" onclick="app.approveItem(${item.id})" style="justify-content: center;">✓ Approve</button>
                            <button class="btn btn-danger"  onclick="app.rejectItem(${item.id})"  style="justify-content: center;">✕ Reject</button>
                        </div>
                    </div>
                </div>
            `).join('');

        } else if (tab === 'approved') {
            tabContent = approvedItems.length === 0 ? `
                <div class="card empty-state"><div class="empty-icon">📦</div><p>No approved items yet</p></div>
            ` : `<div class="items-grid">${approvedItems.map(item => `
                <div class="admin-item-card" style="border-left-color: var(--success);">
                    <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">${item.itemName}</h3>
                    <p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.5rem;">📍 ${item.location} • 📅 ${item.date}</p>
                    <p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.75rem; line-height: 1.5;">${item.description.substring(0, 90)}${item.description.length > 90 ? '...' : ''}</p>
                    ${item.claims && item.claims.length > 0 ? `<div class="badge badge-warning" style="margin-bottom: 0.75rem;">📧 ${item.claims.length} claim${item.claims.length > 1 ? 's' : ''}</div>` : ''}
                    <button class="btn btn-danger btn-sm" onclick="app.deleteApprovedItem(${item.id})" style="width: 100%; justify-content: center;">🗑️ Delete Item</button>
                </div>
            `).join('')}</div>`;

        } else if (tab === 'claims') {
            tabContent = itemsWithClaims.length === 0 ? `
                <div class="card empty-state">
                    <div class="empty-icon">✉️</div>
                    <p>No items with pending claims</p>
                    <p style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--gray-500);">Claims appear here when students submit them</p>
                </div>
            ` : itemsWithClaims.map(item => `
                <div class="admin-item-card" style="border-left-color: var(--purple);">
                    <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.25rem;">${item.itemName}</h3>
                    <p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 1rem;">📍 ${item.location} • 📅 ${item.date}</p>
                    ${item.claims.map(claim => `
                        <div class="claim-card" style="margin-bottom: 0.75rem;">
                            <div style="display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
                                <div style="flex: 1; min-width: 250px;">
                                    <p style="font-weight: 700; margin-bottom: 0.25rem;">${claim.claimerName} <span style="font-weight: 400; color: var(--gray-500); font-size: 0.875rem;">• ID: ${claim.studentId}</span></p>
                                    <p style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.5rem;">📧 ${claim.claimerEmail}</p>
                                    <div style="background: white; padding: 0.75rem; border-radius: 0.5rem; border: 2px solid var(--primary-light); margin-bottom: 0.5rem;">
                                        <p style="font-size: 0.875rem; font-weight: 700; color: var(--primary); margin-bottom: 0.25rem;">🔍 Verification:</p>
                                        <p style="font-size: 0.875rem; color: var(--gray-700); line-height: 1.5;">${claim.description}</p>
                                    </div>
                                    <span class="badge ${claim.status === 'approved' ? 'badge-success' : 'badge-warning'}">
                                        ${claim.status === 'approved' ? '✅' : '⏳'} ${claim.status.toUpperCase()}
                                    </span>
                                </div>
                                ${claim.status === 'pending' ? `
                                    <div style="display: flex; flex-direction: column; gap: 0.5rem; min-width: 140px;">
                                        <button class="btn btn-success btn-sm" onclick="app.approveClaim(${item.id}, ${claim.id})" style="justify-content: center;">✓ Approve</button>
                                        <button class="btn btn-danger btn-sm"  onclick="app.rejectClaim(${item.id}, ${claim.id})"  style="justify-content: center;">✕ Reject</button>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('');

        } else if (tab === 'analytics') {
            tabContent = renderers.renderAdminAnalytics() + renderers.renderActivityLog();

        } else if (tab === 'data') {
            tabContent = `
                <div class="card card-body">
                    <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem;">💾 Data Management</h2>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem;">
                        <div style="background: linear-gradient(135deg, var(--primary-light) 0%, #93c5fd 100%); padding: 1.5rem; border-radius: 1rem; border: 2px solid var(--primary);">
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem; color: #1e40af;">📥 Export Data</h3>
                            <p style="font-size: 0.875rem; color: #1e3a8a; margin-bottom: 1rem;">Download all items and claims as a backup JSON file.</p>
                            <button class="btn btn-primary" onclick="app.exportData()" style="width: 100%; justify-content: center;">📥 Export All Data</button>
                        </div>
                        <div style="background: linear-gradient(135deg, var(--success-light) 0%, #6ee7b7 100%); padding: 1.5rem; border-radius: 1rem; border: 2px solid var(--success);">
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem; color: #065f46;">📤 Import Data</h3>
                            <p style="font-size: 0.875rem; color: #064e3b; margin-bottom: 1rem;">Restore from a backup file. Merges with existing data.</p>
                            <input type="file" id="importFile" accept=".json" style="display: none;" onchange="app.importData(event)">
                            <button class="btn btn-success" onclick="document.getElementById('importFile').click()" style="width: 100%; justify-content: center;">📤 Import Data</button>
                        </div>
                        <div style="background: linear-gradient(135deg, var(--danger-light) 0%, #fca5a5 100%); padding: 1.5rem; border-radius: 1rem; border: 2px solid var(--danger);">
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem; color: #991b1b;">🗑️ Reset System</h3>
                            <p style="font-size: 0.875rem; color: #7f1d1d; margin-bottom: 1rem;">Delete all data permanently. Cannot be undone!</p>
                            <button class="btn btn-danger" onclick="app.resetSystem()" style="width: 100%; justify-content: center;">🗑️ Reset All Data</button>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <!-- Admin Header Banner -->
            <div class="admin-header">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; position: relative; z-index: 1; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h1 style="font-size: 2.5rem; font-weight: 900; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 1rem;">
                            <span>🛡️</span> Admin Dashboard
                        </h1>
                        <p style="opacity: 0.95; font-size: 1.125rem; margin-bottom: 0;">
                            Logged in as <strong>${app.currentAdmin ? app.currentAdmin.name : 'Admin'}</strong>
                        </p>
                    </div>
                    <button onclick="app.logoutAdmin()" 
                        style="background: rgba(255,255,255,0.2); border: 2px solid rgba(255,255,255,0.4); 
                        color: white; padding: 0.6rem 1.25rem; border-radius: 0.75rem; 
                        cursor: pointer; font-weight: 700; font-size: 0.95rem; transition: all 0.2s;"
                        onmouseover="this.style.background='rgba(255,255,255,0.3)'"
                        onmouseout="this.style.background='rgba(255,255,255,0.2)'">
                        🚪 Logout
                    </button>
                </div>
                <div class="admin-stats">
                    <div class="stat-card"><span class="stat-number">${pendingItems.length}</span><span class="stat-label">⏳ Pending Items</span></div>
                    <div class="stat-card"><span class="stat-number">${approvedItems.length}</span><span class="stat-label">✅ Approved Items</span></div>
                    <div class="stat-card"><span class="stat-number">${itemsWithClaims.length}</span><span class="stat-label">📧 Items with Claims</span></div>
                    <div class="stat-card"><span class="stat-number">${app.items.length}</span><span class="stat-label">📦 Total Items</span></div>
                </div>
            </div>

            <!-- Tabs -->
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
                ${tabs.map(t => `
                    <button onclick="app.switchAdminTab('${t.id}')"
                        style="padding: 0.75rem 1.5rem; border-radius: 0.75rem;
                        border: 2px solid ${tab === t.id ? 'var(--primary)' : 'var(--gray-200)'};
                        background: ${tab === t.id ? 'var(--primary)' : 'white'};
                        color: ${tab === t.id ? 'white' : 'var(--gray-700)'};
                        font-weight: 700; cursor: pointer; font-size: 0.95rem;
                        box-shadow: ${tab === t.id ? 'var(--shadow-lg)' : 'var(--shadow-sm)'};
                        transition: all 0.2s;">
                        ${t.label}
                    </button>
                `).join('')}
            </div>

            <!-- Tab Content -->
            ${tabContent}
        `;
    },

    renderAdminAnalytics() {
        const categoryStats = {}, locationStats = {};
        let totalClaims = 0, approvedClaims = 0;

        app.items.forEach(item => {
            categoryStats[item.category] = (categoryStats[item.category] || 0) + 1;
            locationStats[item.location] = (locationStats[item.location] || 0) + 1;
            if (item.claims && item.claims.length > 0) {
                totalClaims += item.claims.length;
                approvedClaims += item.claims.filter(c => c.status === 'approved').length;
            }
        });

        const topCategories = Object.entries(categoryStats).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const topLocations  = Object.entries(locationStats).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const maxCat = Math.max(...topCategories.map(c => c[1]), 1);
        const maxLoc = Math.max(...topLocations.map(l => l[1]), 1);
        const successRate = totalClaims > 0 ? Math.round((approvedClaims / totalClaims) * 100) : 0;

        return `
            <div class="card" style="margin-bottom: 2rem;">
                <div class="card-body">
                    <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem;">📊 Analytics Dashboard</h2>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 2rem;">
                        <div>
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; color: var(--gray-800);">📂 Items by Category</h3>
                            ${topCategories.length === 0 ? `<p style="color: var(--gray-500); font-style: italic;">No items yet</p>` :
                            topCategories.map(([cat, count]) => `
                                <div style="margin-bottom: 0.875rem;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.35rem;">
                                        <span style="font-weight: 600; color: var(--gray-700); font-size: 0.9rem;">${cat}</span>
                                        <span style="font-weight: 700; color: var(--primary); font-size: 0.9rem;">${count}</span>
                                    </div>
                                    <div style="background: var(--gray-200); height: 8px; border-radius: 1rem; overflow: hidden;">
                                        <div style="background: linear-gradient(90deg, var(--primary) 0%, var(--danger) 100%); height: 100%; width: ${(count/maxCat)*100}%; border-radius: 1rem;"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div>
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; color: var(--gray-800);">📍 Top Locations</h3>
                            ${topLocations.length === 0 ? `<p style="color: var(--gray-500); font-style: italic;">No items yet</p>` :
                            topLocations.map(([loc, count]) => `
                                <div style="margin-bottom: 0.875rem;">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.35rem;">
                                        <span style="font-weight: 600; color: var(--gray-700); font-size: 0.9rem;">${loc}</span>
                                        <span style="font-weight: 700; color: var(--success); font-size: 0.9rem;">${count}</span>
                                    </div>
                                    <div style="background: var(--gray-200); height: 8px; border-radius: 1rem; overflow: hidden;">
                                        <div style="background: linear-gradient(90deg, var(--success) 0%, var(--purple) 100%); height: 100%; width: ${(count/maxLoc)*100}%; border-radius: 1rem;"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div>
                            <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; color: var(--gray-800);">🎯 Success Metrics</h3>
                            <div style="text-align: center; padding: 1.5rem; background: linear-gradient(135deg, var(--success-light) 0%, #6ee7b7 100%); border-radius: 1rem; margin-bottom: 1rem;">
                                <div style="font-size: 2.5rem; font-weight: 900; color: var(--success);">${successRate}%</div>
                                <div style="font-size: 0.9rem; font-weight: 600; color: #065f46;">Success Rate</div>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                <div style="text-align: center; padding: 0.875rem; background: var(--gray-50); border-radius: 0.75rem;">
                                    <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">${totalClaims}</div>
                                    <div style="font-size: 0.8rem; color: var(--gray-600); font-weight: 600;">Total Claims</div>
                                </div>
                                <div style="text-align: center; padding: 0.875rem; background: var(--gray-50); border-radius: 0.75rem;">
                                    <div style="font-size: 1.5rem; font-weight: 800; color: var(--success);">${approvedClaims}</div>
                                    <div style="font-size: 0.8rem; color: var(--gray-600); font-weight: 600;">Reunited</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderActivityLog() {
        const recentActivities = app.activityLog.slice(0, 20);
        return `
            <div class="card" style="margin-bottom: 2rem;">
                <div class="card-body">
                    <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1.25rem;">📋 Activity Log</h2>
                    ${recentActivities.length === 0 ? `
                        <div class="empty-state"><div class="empty-icon">📋</div><p>No activity recorded yet</p></div>
                    ` : `
                        <div style="overflow-x: auto;">
                            <table class="claims-table">
                                <thead>
                                    <tr>
                                        <th style="min-width: 140px;">Time</th>
                                        <th style="min-width: 120px;">Admin</th>
                                        <th style="min-width: 160px;">Action</th>
                                        <th>Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${recentActivities.map(a => `
                                        <tr>
                                            <td style="font-size: 0.8rem; color: var(--gray-600);">${new Date(a.timestamp).toLocaleString()}</td>
                                            <td style="font-size: 0.875rem; font-weight: 700; color: var(--primary);">${a.admin || "System"}</td>
                                            <td style="font-weight: 600; font-size: 0.9rem;">${a.action}</td>
                                            <td style="font-size: 0.875rem; color: var(--gray-600);">${a.details}</td>
                                        </tr>
                                    `).join("")}
                                </tbody>
                            </table>
                        </div>
                        <p style="margin-top: 0.75rem; font-size: 0.8rem; color: var(--gray-500); text-align: center;">
                            Showing last ${recentActivities.length} of ${app.activityLog.length} activities
                        </p>
                    `}
                </div>
            </div>
        `;
    }
};