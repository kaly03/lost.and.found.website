// ============================================================
// storage.js — Supabase REST API helpers
// ============================================================

const SUPABASE_URL = 'https://jtnbxtrazvltyytjgrmk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_LFr80QTQ3ET22Bhgpy5_qw_c5HAP-lr';

const storage = {

    // Core fetch helper for all Supabase REST calls
    async query(table, options = {}) {
        const { method = 'GET', body = null, filter = '' } = options;
        const url = `${SUPABASE_URL}/rest/v1/${table}${filter}`;
        const res = await fetch(url, {
            method,
            headers: {
                'apikey':        SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type':  'application/json',
                'Prefer':        method === 'POST' ? 'return=representation' : ''
            },
            body: body ? JSON.stringify(body) : null
        });
        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Supabase error on ${table}: ${err}`);
        }
        if (method === 'DELETE' || res.status === 204) return null;
        return res.json();
    },

    // ── Items ───────────────────────────────────────────────
    async loadItems() {
        const rows = await this.query('items', { filter: '?order=id.desc' });
        return (rows || []).map(row => ({
            ...row,
            claims: row.claims || []
        }));
    },

    async saveItem(item) {
        const url = `${SUPABASE_URL}/rest/v1/items`;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'apikey':        SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type':  'application/json',
                'Prefer':        'resolution=merge-duplicates'
            },
            body: JSON.stringify(item)
        });
        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Supabase error on items: ${err}`);
        }
    },

    async deleteItem(itemId) {
        await this.query('items', {
            method:  'DELETE',
            filter:  `?id=eq.${itemId}`
        });
    },

    async saveItems(items) {
        for (const item of items) await this.saveItem(item);
    },

    // ── User Claims ─────────────────────────────────────────
    async loadUserClaims() {
        const rows = await this.query('user_claims', { filter: '?order=id.desc' });
        return rows || [];
    },

    async saveUserClaim(claim) {
        const url = `${SUPABASE_URL}/rest/v1/user_claims`;
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'apikey':        SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type':  'application/json',
                'Prefer':        'resolution=merge-duplicates'
            },
            body: JSON.stringify(claim)
        });
        if (!res.ok) {
            const err = await res.text();
            throw new Error(`Supabase error on user_claims: ${err}`);
        }
    },

    async saveUserClaims(claims) {
        for (const claim of claims) await this.saveUserClaim(claim);
    },

    // ── Activity Log ────────────────────────────────────────
    async loadActivityLog() {
        const rows = await this.query('activity_log', { filter: '?order=id.desc&limit=100' });
        return rows || [];
    },

    async saveActivityEntry(entry) {
        await this.query('activity_log', { method: 'POST', body: entry });
    },

    async saveActivityLog(log) {
        for (const entry of log) await this.saveActivityEntry(entry);
    },

    // ── Admins ───────────────────────────────────────────────
    async loginAdmin(username, password) {
        const rows = await this.query('admins', {
            filter: `?username=eq.${encodeURIComponent(username)}&password=eq.${encodeURIComponent(password)}`
        });
        if (rows && rows.length > 0) return rows[0];
        return null;
    },

    // ── User credentials (localStorage — personal per device) ──
    loadCurrentUserEmail()    { return localStorage.getItem('currentUserEmail') || ''; },
    saveCurrentUserEmail(e)   { localStorage.setItem('currentUserEmail', e); },
    loadCurrentStudentId()    { return localStorage.getItem('currentStudentId') || ''; },
    saveCurrentStudentId(id)  { localStorage.setItem('currentStudentId', id); },
    clearUserCredentials()    { localStorage.removeItem('currentUserEmail'); localStorage.removeItem('currentStudentId'); },

    // ── Admin session (localStorage) ─────────────────────────
    loadAdminSession()        { const s = localStorage.getItem('adminSession'); return s ? JSON.parse(s) : null; },
    saveAdminSession(admin)   { localStorage.setItem('adminSession', JSON.stringify(admin)); },
    clearAdminSession()       { localStorage.removeItem('adminSession'); }
};