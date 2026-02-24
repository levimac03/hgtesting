/* ============================================
   HomeGuard — App Router & State Manager
   ============================================ */

const App = {
    currentScreen: null,
    history: [],

    state: {
        user: { name: 'Alex Johnson', email: 'alex.johnson@email.com', initials: 'AJ' },
        zip: '',
        selectedProviders: {},
    },

    // ── Screen map ──
    screens: {
        'welcome': () => screenWelcome(),
        'signup': () => screenSignup(),
        'login': () => screenLogin(),
        'zip': () => screenZipCode(),
        'internet': () => screenInternet(),
        'utilities': () => screenUtilities(),
        'security': () => screenSecurity(),
        'dashboard': () => screenDashboard(),
        'services': () => screenServices(),
        'service-detail': (param) => screenServiceDetail(param),
        'account': () => screenAccount(),
    },

    // ── Navigate to a screen ──
    navigate(screenId, param) {
        const container = document.getElementById('app');
        const renderFn = this.screens[screenId];
        if (!renderFn) return;

        const isBack = this.isGoingBack(screenId);

        // Animate out old screen
        const oldScreen = container.querySelector('.screen');
        if (oldScreen) {
            oldScreen.classList.add(isBack ? 'exiting-back' : 'exiting');
            setTimeout(() => oldScreen.remove(), 400);
        }

        // Render new screen
        const temp = document.createElement('div');
        temp.innerHTML = renderFn(param);
        const newScreen = temp.firstElementChild;
        newScreen.classList.add(isBack ? 'entering-back' : 'entering');
        container.appendChild(newScreen);

        // Clean up animation class
        setTimeout(() => {
            newScreen.classList.remove('entering', 'entering-back');
        }, 450);

        // Update history
        if (!isBack) {
            this.history.push(this.currentScreen);
        }
        this.currentScreen = screenId;

        // Update status bar time
        this.updateStatusBarTime();
    },

    isGoingBack(screenId) {
        const flow = ['welcome', 'signup', 'login', 'zip', 'internet', 'utilities', 'security', 'dashboard', 'services', 'service-detail', 'account'];
        const mainTabs = ['dashboard', 'services', 'account'];

        // Tab switches aren't "back"
        if (mainTabs.includes(screenId) && mainTabs.includes(this.currentScreen)) {
            return false;
        }

        // Going back to services from service-detail
        if (this.currentScreen === 'service-detail' && screenId === 'services') {
            return true;
        }

        const oldIdx = flow.indexOf(this.currentScreen);
        const newIdx = flow.indexOf(screenId);
        return newIdx < oldIdx;
    },

    // ── Auth handlers ──
    handleSignup() {
        const name = document.getElementById('signup-name')?.value || 'Alex Johnson';
        const email = document.getElementById('signup-email')?.value || 'alex@email.com';
        if (name) {
            this.state.user.name = name;
            const parts = name.trim().split(' ');
            this.state.user.initials = parts.map(p => p[0]).join('').toUpperCase().slice(0, 2);
        }
        if (email) this.state.user.email = email;
        this.navigate('zip');
    },

    handleLogin() {
        this.navigate('dashboard');
    },

    // ── Zip code input ──
    onZipInput(input) {
        input.value = input.value.replace(/\D/g, '').slice(0, 5);
        this.state.zip = input.value;
    },

    // ── Provider selection ──
    selectProvider(card, id) {
        // Scope to .provider-group if present (water vs electric), else .providers-list
        const group = card.closest('.provider-group') || card.closest('.providers-list');
        if (group) {
            const allCards = group.querySelectorAll('.provider-card');
            const wasSelected = card.classList.contains('selected');
            allCards.forEach(c => c.classList.remove('selected'));
            if (!wasSelected) {
                card.classList.add('selected');
                this.state.selectedProviders[id] = true;
            } else {
                delete this.state.selectedProviders[id];
            }
        }
    },

    // ── Status bar ──
    updateStatusBarTime() {
        const timeEl = document.querySelector('.status-bar .time');
        if (timeEl) {
            const now = new Date();
            let h = now.getHours();
            const m = now.getMinutes().toString().padStart(2, '0');
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12 || 12;
            timeEl.textContent = `${h}:${m} ${ampm}`;
        }
    },

    // ── Init ──
    init() {
        this.navigate('welcome');

        // Update time every minute
        this.updateStatusBarTime();
        setInterval(() => this.updateStatusBarTime(), 60000);
    },
};

// Start the app
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
