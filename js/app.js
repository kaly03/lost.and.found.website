// ============================================================
// app.js — core application state and logic
// ============================================================

const app = {
    currentPage: 'home',
    items: [],
    userClaims: [],
    activityLog: [],
    currentUserEmail: '',
    currentStudentId: '',
    isAdminAuthenticated: false,
    ADMIN_PASSWORD: 'admin123',
    CATEGORIES: ['Electronics', 'Clothing', 'Books', 'Sports Equipment', 'Accessories', 'Other'],
    CATEGORY_COLORS: {
        'Electronics':      { bg: '#dbeafe', text: '#1e40af', icon: '📱' },
        'Clothing':         { bg: '#dcfce7', text: '#166534', icon: '👕' },
        'Books':            { bg: '#fed7aa', text: '#9a3412', icon: '📚' },
        'Sports Equipment': { bg: '#fce7f3', text: '#9f1239', icon: '⚽' },
        'Accessories':      { bg: '#e9d5ff', text: '#6b21a8', icon: '🎒' },
        'Other':            { bg: '#e5e7eb', text: '#374151', icon: '📦' }
    },

    // ── Init ────────────────────────────────────────────────
    async init() {
        document.getElementById('mainContent').innerHTML = `
            <div style="text-align:center; padding: 4rem;">
                <div class="spinner"></div>
                <p style="color: var(--gray-600); font-size: 1.125rem; margin-top: 1rem;">Loading KnightTrack...</p>
            </div>`;
        try {
            this.items       = await storage.loadItems();
            this.userClaims  = await storage.loadUserClaims();
            this.activityLog = await storage.loadActivityLog();
        } catch (err) {
            console.error('Failed to load data:', err);
            this.showToast('Could not connect to database. Check your connection.', 'error');
        }
        this.currentUserEmail = storage.loadCurrentUserEmail();
        this.currentStudentId = storage.loadCurrentStudentId();
        this.checkURLHash();
        this.navigate('home');
    },

    // ── URL hash ─────────────────────────────────────────────
    checkURLHash() {
        const hash = window.location.hash;
        if (hash.startsWith('#item-')) {
            const itemId = parseInt(hash.substring(6));
            setTimeout(() => this.navigateToItem(itemId), 500);
        }
    },

    navigateToItem(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) { this.showToast('Item not found.', 'error'); this.navigate('items'); return; }
        if (item.status !== 'approved') { this.showToast('This item is pending admin approval.', 'error'); this.navigate('items'); return; }
        this.navigate('items');
        setTimeout(() => {
            const card = document.querySelector(`[data-item-id="${itemId}"]`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.style.animation = 'highlight 2s ease-in-out';
                card.style.boxShadow = '0 0 0 4px var(--primary), 0 10px 30px rgba(239,68,68,0.3)';
                this.showToast(`Found: ${item.itemName}! Scroll down to claim.`, 'success');
                setTimeout(() => { card.style.animation = ''; card.style.boxShadow = ''; }, 3000);
            }
        }, 600);
        history.replaceState(null, null, ' ');
    },

    // ── Toast ────────────────────────────────────────────────
    showToast(message, type = 'success', title = null) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const icons  = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
        const titles = { success: 'Success', error: 'Error', warning: 'Warning', info: 'Info' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                <div class="toast-title">${title || titles[type]}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
        container.appendChild(toast);
        setTimeout(() => { if (toast.parentElement) toast.remove(); }, 3000);
    },

    // ── Char counter ─────────────────────────────────────────
    updateCharCount(textarea) {
        const counter = document.getElementById('charCounter');
        if (!counter) return;
        const count = textarea.value.length, max = textarea.maxLength;
        counter.textContent = `${count}/${max} characters`;
        counter.classList.remove('warning', 'danger');
        if (count > max * 0.9) counter.classList.add('danger');
        else if (count > max * 0.75) counter.classList.add('warning');
    },

    // ── Activity log ─────────────────────────────────────────
    async addActivity(action, details) {
        const adminName = this.currentAdmin ? this.currentAdmin.name : 'System';
        const entry = { id: Date.now(), timestamp: new Date().toISOString(), action, details, admin: adminName };
        this.activityLog.unshift(entry);
        if (this.activityLog.length > 100) this.activityLog = this.activityLog.slice(0, 100);
        try { await storage.saveActivityEntry(entry); } catch(e) { console.error('Activity log error:', e); }
    },

    // ── Credentials ───────────────────────────────────────────
    saveCurrentUserEmail(email) { this.currentUserEmail = email; storage.saveCurrentUserEmail(email); },
    saveCurrentStudentId(id)    { this.currentStudentId = id;    storage.saveCurrentStudentId(id); },

    // ── Export / Import / Reset ───────────────────────────────
    exportData() {
        const data = { items: this.items, userClaims: this.userClaims, activityLog: this.activityLog, exportDate: new Date().toISOString(), version: '1.0' };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url  = URL.createObjectURL(blob);
        Object.assign(document.createElement('a'), { href: url, download: `lost-found-backup-${new Date().toISOString().split('T')[0]}.json` }).click();
        URL.revokeObjectURL(url);
        this.addActivity('Data Exported', `Exported ${this.items.length} items`);
        this.showToast('Data exported successfully!', 'success');
    },

    async importData(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.items || !Array.isArray(data.items)) throw new Error('Invalid format');
                const existingIds = new Set(this.items.map(i => i.id));
                for (const item of data.items) {
                    if (!existingIds.has(item.id)) { this.items.push(item); await storage.saveItem(item); }
                }
                this.showToast('Data imported successfully!', 'success');
                this.render();
            } catch (err) {
                this.showToast('Failed to import. Invalid file format.', 'error');
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    },

    resetSystem() {
        this.showConfirm('⚠️ Reset All Data?',
            'This will permanently delete ALL items, claims, and logs.\n\nThis CANNOT be undone!',
            async (confirmed) => {
                if (!confirmed) return;
                for (const item of this.items) await storage.deleteItem(item.id);
                this.items = []; this.userClaims = []; this.activityLog = [];
                this.showToast('System reset successfully!', 'success');
                this.render();
            }
        );
    },

    // ── Duplicate / Similar ───────────────────────────────────
    findDuplicates(itemName, category) {
        const words = itemName.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
        return this.items.filter(item => {
            if (item.category !== category) return false;
            const iw = item.itemName.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
            return words.some(w => iw.some(iw2 => w === iw2 || w.includes(iw2) || iw2.includes(w)));
        });
    },

    findSimilarItems(currentItem) {
        const approved = this.items.filter(i => i.status === 'approved' && i.id !== currentItem.id);
        const samecat  = approved.filter(i => i.category === currentItem.category);
        const cwords   = currentItem.itemName.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
        return samecat.filter(item => {
            const iw = item.itemName.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
            return cwords.some(cw => iw.some(iw2 => cw === iw2 || cw.includes(iw2) || iw2.includes(cw)));
        });
    },

    // ── Image helpers ─────────────────────────────────────────
    async compressImage(base64Str) {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = base64Str;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const scale  = Math.min(1, 800 / img.width);
                canvas.width = img.width * scale; canvas.height = img.height * scale;
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL('image/jpeg', 0.7));
            };
        });
    },

    async handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        if (file.size > 5000000) { alert('⚠️ Image size must be less than 5MB.'); event.target.value = ''; return; }
        const reader = new FileReader();
        reader.onload = async (e) => {
            const compressed = await this.compressImage(e.target.result);
            document.getElementById('imagePreview').classList.remove('hidden');
            document.getElementById('previewImg').src = compressed;
        };
        reader.readAsDataURL(file);
    },

    removeImage() {
        document.getElementById('imagePreview').classList.add('hidden');
        document.getElementById('previewImg').src = '';
        document.getElementById('itemImage').value = '';
    },

    // ── Navigation ────────────────────────────────────────────
    navigate(page) {
        this.currentPage = page;
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.page === page));
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileBtn  = document.querySelector('.mobile-menu-btn');
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (mobileBtn)  mobileBtn.setAttribute('aria-expanded', 'false');
        if (page === 'admin') { this.isAdminAuthenticated = false; this.currentAdmin = null; this.activeAdminTab = 'pending'; }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.render();
    },

    toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        const btn  = document.querySelector('.mobile-menu-btn');
        btn.setAttribute('aria-expanded', menu.classList.toggle('active'));
    },

    // ── Render ────────────────────────────────────────────────
    render() {
        const content = document.getElementById('mainContent');
        switch (this.currentPage) {
            case 'home':      content.innerHTML = renderers.renderHome();      break;
            case 'items':     content.innerHTML = renderers.renderItems();     this.attachItemsListeners(); break;
            case 'submit':    content.innerHTML = renderers.renderSubmit();    this.attachSubmitListeners(); break;
            case 'my-claims': content.innerHTML = renderers.renderMyClaims(); break;
            case 'docs':      content.innerHTML = renderers.renderDocs();      break;
            case 'admin':
                if (this.isAdminAuthenticated) { content.innerHTML = renderers.renderAdmin(); }
                else { content.innerHTML = renderers.renderAdminLogin(); this.attachAdminLoginListeners(); }
                break;
        }
    },

    // ── Items listeners ───────────────────────────────────────
    attachItemsListeners() {
        const searchInput    = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        let searchTimeout;
        const filterItems = () => {
            const q = searchInput.value.toLowerCase(), cat = categoryFilter.value;
            document.getElementById('itemsContainer').innerHTML = `
                <div class="search-loading" style="grid-column: 1 / -1;">
                    <div class="search-loading-spinner"></div>
                    <p style="font-size: 1.125rem; font-weight: 600;">Searching items...</p>
                </div>`;
            setTimeout(() => {
                const filtered = this.items.filter(item => {
                    if (item.status !== 'approved') return false;
                    return (item.itemName.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.location.toLowerCase().includes(q))
                        && (cat === 'all' || item.category === cat);
                });
                document.getElementById('itemCount').textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
                document.getElementById('itemsContainer').innerHTML = filtered.length === 0
                    ? `<div class="card empty-state" style="grid-column:1/-1;"><div class="empty-icon">📦</div><p>No items found</p></div>`
                    : filtered.map(item => renderers.renderItemCard(item)).join('');
            }, 300);
        };
        searchInput.addEventListener('input', () => { clearTimeout(searchTimeout); searchTimeout = setTimeout(filterItems, 300); });
        categoryFilter.addEventListener('change', filterItems);
    },

    // ── Submit form ───────────────────────────────────────────
    attachSubmitListeners() {
        document.getElementById('submitForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleSubmit(); });
    },

    handleSubmit() {
        const itemName = document.getElementById('itemName').value;
        const category = document.getElementById('category').value;
        const duplicates = this.findDuplicates(itemName, category);
        if (duplicates.length > 0) {
            const names = duplicates.slice(0, 3).map(d => d.itemName).join(', ');
            this.showConfirm('⚠️ Similar Items Found',
                `We found ${duplicates.length} similar item(s):\n\n${names}\n\nIs this a different item?`,
                (confirmed) => { if (confirmed) this.submitNewItem(); }
            );
        } else {
            this.submitNewItem();
        }
    },

    async submitNewItem() {
        const submitBtn = document.querySelector('#submitForm button[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Submitting...'; }

        const previewSrc = document.getElementById('previewImg').src;
        const newItem = {
            id:            Date.now(),
            itemName:      document.getElementById('itemName').value,
            category:      document.getElementById('category').value,
            location:      document.getElementById('location').value,
            date:          document.getElementById('date').value,
            description:   document.getElementById('description').value,
            finderName:    document.getElementById('finderName').value,
            finderContact: document.getElementById('finderContact').value,
            image:         previewSrc && previewSrc.startsWith('data:') ? previewSrc : null,
            status:        'pending',
            submittedDate: new Date().toISOString(),
            claims:        []
        };

        try {
            await storage.saveItem(newItem);
            this.items.push(newItem);
            await this.addActivity('Item Submitted', `"${newItem.itemName}" (${newItem.category}) by ${newItem.finderName}`);
            this.showToast('Item submitted successfully!', 'success');
            this.navigate('home');
        } catch (err) {
            console.error('Submit error:', err);
            this.showToast('Failed to submit item. Please try again.', 'error');
            if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = '✓ Submit Item Report'; }
        }
    },

    // ── Claim modal ───────────────────────────────────────────
    showClaimModal(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;
        document.body.insertAdjacentHTML('beforeend', `
            <div class="modal-overlay" id="claimModal" onclick="app.closeModalOnBackdrop(event)" role="dialog" aria-modal="true">
                <div class="modal">
                    <div class="modal-header">
                        <h2 class="modal-title">🎯 Claim Item</h2>
                        <button class="modal-close" onclick="app.closeClaimModal()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="info-banner" style="margin-top: 0;">
                            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">${item.itemName}</h3>
                            <p style="font-size: 0.95rem; color: #1e3a8a;">📍 Found at <strong>${item.location}</strong> on <strong>${item.date}</strong></p>
                        </div>
                        <form id="claimForm">
                            <input type="hidden" id="claimItemId" value="${itemId}">
                            <div class="form-group">
                                <label class="form-label">Your Name <span class="required">*</span></label>
                                <input type="text" id="claimerName" class="form-input" required placeholder="First and Last Name">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email Address <span class="required">*</span></label>
                                <input type="email" id="claimerEmail" class="form-input" required placeholder="your.email@school.edu">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Student ID <span class="required">*</span></label>
                                <input type="text" id="studentId" class="form-input" required placeholder="Enter your student ID">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Why is this your item? <span class="required">*</span></label>
                                <textarea id="claimDescription" class="form-textarea" required placeholder="Provide specific identifying details..."></textarea>
                            </div>
                            <div class="flex gap-2 flex-wrap">
                                <button type="submit" class="btn btn-primary" style="flex: 1;">✓ Submit Claim</button>
                                <button type="button" class="btn btn-outline" onclick="app.closeClaimModal()">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>`);
        document.getElementById('claimForm').addEventListener('submit', (e) => { e.preventDefault(); this.handleClaimSubmit(); });
        setTimeout(() => document.getElementById('claimerName').focus(), 100);
    },

    closeClaimModal()           { const m = document.getElementById('claimModal'); if (m) m.remove(); },
    closeModalOnBackdrop(event) { if (event.target.classList.contains('modal-overlay')) this.closeClaimModal(); },

    async handleClaimSubmit() {
        const itemId = parseInt(document.getElementById('claimItemId').value);
        const item   = this.items.find(i => i.id === itemId);
        if (!item) return;

        const submitBtn = document.querySelector('#claimForm button[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Submitting...'; }

        if (!item.claims) item.claims = [];
        const claim = {
            id:           Date.now(),
            claimerName:  document.getElementById('claimerName').value,
            claimerEmail: document.getElementById('claimerEmail').value,
            studentId:    document.getElementById('studentId').value,
            description:  document.getElementById('claimDescription').value,
            claimDate:    new Date().toISOString(),
            status:       'pending'
        };
        item.claims.push(claim);

        try {
            await storage.saveItem(item);
            const userClaim = { id: claim.id, itemId, itemName: item.itemName, email: claim.claimerEmail, studentId: claim.studentId, submittedDate: new Date().toISOString(), status: 'Pending' };
            this.userClaims.push(userClaim);
            await storage.saveUserClaim(userClaim);
            if (!this.currentUserEmail) this.saveCurrentUserEmail(claim.claimerEmail);
            if (!this.currentStudentId) this.saveCurrentStudentId(claim.studentId);
            await this.addActivity('Claim Submitted', `"${item.itemName}" claimed by ${claim.claimerName}`);
            this.closeClaimModal();
            this.showToast('Claim submitted! Track it in "My Claims"', 'success');
        } catch (err) {
            console.error('Claim error:', err);
            this.showToast('Failed to submit claim. Please try again.', 'error');
            if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = '✓ Submit Claim'; }
        }
    },

    // ── User credentials ──────────────────────────────────────
    setUserCredentials() {
        const email     = document.getElementById('emailInput').value.trim();
        const studentId = document.getElementById('studentIdInput').value.trim();
        if (!email)                                       { alert('⚠️ Please enter your email address'); return; }
        if (!email.includes('@') || !email.includes('.')) { alert('⚠️ Please enter a valid email address'); return; }
        if (!studentId)                                   { alert('⚠️ Please enter your student ID'); return; }
        this.saveCurrentUserEmail(email);
        this.saveCurrentStudentId(studentId);
        this.showToast(`🔐 Verified: ${email}`, 'success');
        this.render();
    },

    changeCredentials() {
        this.currentUserEmail = ''; this.currentStudentId = '';
        storage.clearUserCredentials();
        this.render();
    },

    markAsReunited(claimId) {
        const claim = this.userClaims.find(c => c.id === claimId);
        if (!claim) return;
        this.showConfirm('🎉 Confirm Item Retrieved', `Did you pick up your "${claim.itemName}"?`,
            async (confirmed) => {
                if (!confirmed) return;
                claim.status = 'Reunited';
                claim.reunitedDate = new Date().toISOString();
                await storage.saveUserClaim(claim);
                await this.addActivity('Item Reunited', `"${claim.itemName}" returned to student`);
                this.showToast('🎉 Glad we could help!', 'success');
                this.render();
            }
        );
    },

    // ── QR Code ───────────────────────────────────────────────
    currentQRItem: null,

    showQRCode(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;
        this.currentQRItem = item;
        const itemURL = `${window.location.origin}${window.location.pathname}#item-${item.id}`;
        document.getElementById('qrItemInfo').innerHTML = `
            <div style="background: var(--gray-100); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">${item.itemName}</h3>
                <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">📍 ${item.location} • 📅 ${item.date}</p>
            </div>`;
        const container = document.getElementById('qrCodeContainer');
        container.innerHTML = '';
        new QRCode(container, { text: itemURL, width: 256, height: 256, colorDark: '#000000', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.H });
        document.getElementById('qrModal').style.display = 'block';
    },

    downloadQRCode() {
        const qrImage = document.querySelector('#qrCodeContainer img');
        if (!qrImage || !this.currentQRItem) return;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 600; canvas.height = 700;
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 600, 700);
        const img = new Image();
        img.onload = () => {
            ctx.drawImage(img, 172, 50, 256, 256);
            ctx.fillStyle = '#000000'; ctx.textAlign = 'center';
            ctx.font = 'bold 32px Arial'; ctx.fillText('Lost & Found', 300, 350);
            ctx.font = 'bold 28px Arial'; ctx.fillText(this.currentQRItem.itemName, 300, 400);
            ctx.font = '20px Arial';
            ctx.fillText(`📍 ${this.currentQRItem.location}`, 300, 440);
            ctx.fillText(`📅 ${this.currentQRItem.date}`, 300, 470);
            ctx.font = 'bold 18px Arial'; ctx.fillText('Scan to claim this item!', 300, 520);
            Object.assign(document.createElement('a'), { download: `qr-${this.currentQRItem.itemName.replace(/\s+/g,'-')}.png`, href: canvas.toDataURL() }).click();
            this.showToast('QR code downloaded!', 'success');
        };
        img.src = qrImage.src;
    },

    closeQRModal(event) {
        if (event && !event.target.classList.contains('modal-overlay')) return;
        document.getElementById('qrModal').style.display = 'none';
        this.currentQRItem = null;
    },

    // ── Email preview ─────────────────────────────────────────
    currentEmailData: null,

    showEmailPreview(item, claim) {
        this.currentEmailData = { item, claim };
        document.getElementById('emailContent').innerHTML = `
            <div style="margin-bottom:1rem; padding-bottom:1rem; border-bottom:2px solid var(--gray-200);">
                <p style="margin:0.25rem 0; font-size:0.875rem;"><strong>To:</strong> ${claim.claimerEmail}</p>
                <p style="margin:0.25rem 0; font-size:0.875rem;"><strong>Subject:</strong> ✅ Your Lost Item Claim Has Been Approved!</p>
            </div>
            <p>Hi ${claim.claimerName},</p>
            <p><strong>Great news!</strong> Your claim for <strong>"${item.itemName}"</strong> has been approved!</p>
            <div style="background:linear-gradient(135deg,#dcfce7 0%,#86efac 100%);padding:1rem;border-radius:0.5rem;margin:1.5rem 0;border-left:4px solid #22c55e;">
                <p style="margin:0.5rem 0;font-weight:600;">📍 Pick Up: Main Office, Creekside High School</p>
                <p style="margin:0.5rem 0;font-weight:600;">🕐 Hours: Monday–Friday, 8:00 AM – 3:00 PM</p>
                <p style="margin:0.5rem 0;font-weight:600;">🎒 Bring: Student ID + this email</p>
            </div>
            <p style="font-size:0.875rem;color:var(--gray-600);">- Creekside Lost & Found Team</p>`;
        document.getElementById('emailModal').style.display = 'block';
    },

    copyEmailText() {
        const { item, claim } = this.currentEmailData;
        const text = `To: ${claim.claimerEmail}\nSubject: ✅ Your Lost Item Claim Has Been Approved!\n\nHi ${claim.claimerName},\n\nYour claim for "${item.itemName}" has been approved!\n\nPick up at the Main Office (Mon–Fri 8AM–3PM). Bring your Student ID.\n\n- Creekside Lost & Found Team`;
        navigator.clipboard.writeText(text).then(() => this.showToast('📋 Email copied!', 'success')).catch(() => this.showToast('Failed to copy.', 'error'));
    },

    openEmailApp() {
        const { item, claim } = this.currentEmailData;
        const subject = encodeURIComponent('✅ Your Lost Item Claim Has Been Approved!');
        const body    = encodeURIComponent(`Hi ${claim.claimerName},\n\nYour claim for "${item.itemName}" has been approved!\n\nPick up at the Main Office (Mon–Fri 8AM–3PM). Bring your Student ID.\n\n- Creekside Lost & Found Team`);
        window.location.href = `mailto:${claim.claimerEmail}?subject=${subject}&body=${body}`;
    },

    closeEmailModal(event) {
        if (event && !event.target.classList.contains('modal-overlay')) return;
        document.getElementById('emailModal').style.display = 'none';
        this.currentEmailData = null;
    },

    // ── Confirm modal ─────────────────────────────────────────
    confirmCallback: null,

    showConfirm(title, message, callback) {
        this.confirmCallback = callback;
        document.getElementById('confirmTitle').textContent   = title;
        document.getElementById('confirmMessage').textContent = message;
        document.getElementById('confirmModal').style.display = 'block';
    },

    confirmOk() {
        document.getElementById('confirmModal').style.display = 'none';
        if (this.confirmCallback) { this.confirmCallback(true); this.confirmCallback = null; }
    },

    cancelConfirm(event) {
        if (event && event.target.closest('.modal') && !event.target.classList.contains('modal-overlay')) return;
        document.getElementById('confirmModal').style.display = 'none';
        if (this.confirmCallback) { this.confirmCallback(false); this.confirmCallback = null; }
    },

    // ── Admin tabs ────────────────────────────────────────────
    activeAdminTab: 'pending',
    switchAdminTab(tab) {
        this.activeAdminTab = tab;
        document.getElementById('mainContent').innerHTML = renderers.renderAdminFull(tab);
    },

    // ── Admin login ───────────────────────────────────────────
    currentAdmin: null,

    attachAdminLoginListeners() {
        document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('adminUsername').value.trim();
            const password = document.getElementById('adminPassword').value;
            const btn = document.querySelector('#adminLoginForm button[type="submit"]');
            btn.disabled = true;
            btn.textContent = '⏳ Checking...';
            try {
                const admin = await storage.loginAdmin(username, password);
                if (admin) {
                    this.isAdminAuthenticated = true;
                    this.currentAdmin = admin;
                    storage.saveAdminSession(admin);
                    this.render();
                } else {
                    document.getElementById('loginError').classList.remove('hidden');
                    document.getElementById('adminPassword').value = '';
                    document.getElementById('adminPassword').focus();
                    btn.disabled = false;
                    btn.textContent = '🔒 Login to Admin Panel';
                }
            } catch (err) {
                console.error('Login error:', err);
                this.showToast('Login failed. Please try again.', 'error');
                btn.disabled = false;
                btn.textContent = '🔒 Login to Admin Panel';
            }
        });
        document.getElementById('adminPassword').addEventListener('input', () => document.getElementById('loginError').classList.add('hidden'));
    },

    logoutAdmin() {
        this.isAdminAuthenticated = false;
        this.currentAdmin = null;
        storage.clearAdminSession();
        this.navigate('home');
    },

    togglePasswordVisibility() {
        const input = document.getElementById('adminPassword');
        const btn   = document.getElementById('togglePassword');
        if (input.type === 'password') { input.type = 'text'; btn.textContent = 'Hide'; }
        else                           { input.type = 'password'; btn.textContent = 'Show'; }
    },

    // ── Admin actions ─────────────────────────────────────────
    async approveItem(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;
        item.status = 'approved';
        await storage.saveItem(item);
        await this.addActivity('Item Approved', `"${item.itemName}" - Now visible to students`);
        this.showToast('Item approved!', 'success');
        this.render();
    },

    rejectItem(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;
        this.showConfirm('⚠️ Reject this item?', `Item: ${item.itemName}\n\nThis cannot be undone.`, async (confirmed) => {
            if (!confirmed) return;
            await storage.deleteItem(itemId);
            this.items = this.items.filter(i => i.id !== itemId);
            await this.addActivity('Item Rejected', `"${item.itemName}" removed`);
            this.showToast(`❌ Rejected "${item.itemName}"`, 'success');
            this.render();
        });
    },

    deleteApprovedItem(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return;
        const hasClaims = item.claims && item.claims.length > 0;
        this.showConfirm('🗑️ Delete this item?',
            `Item: ${item.itemName}${hasClaims ? `\n\n⚠️ Has ${item.claims.length} claim(s)!` : ''}\n\nThis cannot be undone.`,
            async (confirmed) => {
                if (!confirmed) return;
                await storage.deleteItem(itemId);
                this.items = this.items.filter(i => i.id !== itemId);
                await this.addActivity('Item Deleted', `"${item.itemName}"`);
                this.showToast(`🗑️ Deleted "${item.itemName}"`, 'success');
                this.render();
            }
        );
    },

    approveClaim(itemId, claimId) {
        const item  = this.items.find(i => i.id === itemId);
        const claim = item && item.claims.find(c => c.id === claimId);
        if (!item || !claim) return;
        this.showConfirm('✅ Approve this claim?',
            `Claimant: ${claim.claimerName}\nEmail: ${claim.claimerEmail}\nItem: ${item.itemName}\n\nThis will approve the claim and delete the item.`,
            async (confirmed) => {
                if (!confirmed) return;
                const uc = this.userClaims.find(c => c.id === claimId);
                if (uc) { uc.status = 'Approved'; await storage.saveUserClaim(uc); }
                await storage.deleteItem(itemId);
                this.items = this.items.filter(i => i.id !== itemId);
                await this.addActivity('Claim Approved', `"${item.itemName}" claimed by ${claim.claimerName}`);
                this.showToast(`✅ Approved claim from ${claim.claimerName}`, 'success');
                this.showEmailPreview(item, claim);
                this.render();
            }
        );
    },

    rejectClaim(itemId, claimId) {
        const item  = this.items.find(i => i.id === itemId);
        const claim = item && item.claims.find(c => c.id === claimId);
        if (!item || !claim) return;
        this.showConfirm('❌ Reject this claim?', `Claimant: ${claim.claimerName}\nItem: ${item.itemName}`, async (confirmed) => {
            if (!confirmed) return;
            const uc = this.userClaims.find(c => c.id === claimId);
            if (uc) { uc.status = 'Rejected'; await storage.saveUserClaim(uc); }
            item.claims = item.claims.filter(c => c.id !== claimId);
            await storage.saveItem(item);
            await this.addActivity('Claim Rejected', `"${item.itemName}" claim from ${claim.claimerName} rejected`);
            this.showToast(`❌ Rejected claim from ${claim.claimerName}`, 'success');
            this.render();
        });
    }
};

// Start the app once the page loads
window.addEventListener('DOMContentLoaded', () => app.init());