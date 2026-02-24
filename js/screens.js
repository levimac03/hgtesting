/* ============================================
   HomeGuard — Screen Render Functions
   ============================================ */

// ── SVG Icons ──
const ICONS = {
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polyline points="9 18 15 12 9 6"/></svg>`,
  signal: `<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><rect x="1" y="14" width="4" height="8" rx="1"/><rect x="7" y="10" width="4" height="12" rx="1"/><rect x="13" y="6" width="4" height="16" rx="1"/><rect x="19" y="2" width="4" height="20" rx="1"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  battery: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="14"><rect x="1" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="8" width="14" height="8" rx="1"/><rect x="21" y="10" width="2" height="4" rx="0.5"/></svg>`,
};

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '★';
  for (let i = full + half; i < 5; i++) s += '☆';
  return s;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. WELCOME / SPLASH
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenWelcome() {
  return `
    <div class="screen screen-welcome" id="screen-welcome">
      <div class="welcome-logo stagger-in">
        <div class="logo-icon">${ICONS.shield}</div>
        <h1>HomeGuard</h1>
        <p class="tagline">Your home, simplified. Welcome to effortless homeownership.</p>
      </div>

      <div class="welcome-features stagger-in">
        <div class="welcome-feature">
          <div class="wf-icon">🏠</div>
          <span class="wf-text">Set up utilities & internet in minutes</span>
        </div>
        <div class="welcome-feature">
          <div class="wf-icon">💳</div>
          <span class="wf-text">Pay all your home bills in one place</span>
        </div>
        <div class="welcome-feature">
          <div class="wf-icon">🛡️</div>
          <span class="wf-text">Find trusted home services near you</span>
        </div>
      </div>

      <div class="welcome-cta stagger-in">
        <button class="btn btn-primary btn-full btn-lg" onclick="App.navigate('signup')">
          Get Started
        </button>
        <p class="text-center text-muted text-sm mt-lg">
          Already have an account? <a href="#" onclick="App.navigate('login'); return false;">Sign In</a>
        </p>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. SIGN UP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenSignup() {
  return `
    <div class="screen screen-auth" id="screen-signup">
      <div class="auth-header stagger-in">
        <div class="auth-logo">${ICONS.shield}</div>
        <h2>Create Account</h2>
        <p class="text-muted">Join thousands of happy homeowners</p>
      </div>

      <div class="auth-form stagger-in">
        <div class="input-group">
          <label>Full Name</label>
          <input class="input-field" type="text" placeholder="Alex Johnson" id="signup-name" />
        </div>
        <div class="input-group">
          <label>Email Address</label>
          <input class="input-field" type="email" placeholder="alex@email.com" id="signup-email" />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input class="input-field" type="password" placeholder="••••••••" id="signup-pass" />
        </div>

        <button class="btn btn-primary btn-full btn-lg mt-md" onclick="App.handleSignup()">
          Create Account
        </button>

        <div class="divider">
          <span>or continue with</span>
        </div>

        <div style="display:flex; gap:var(--space-md);">
          <button class="btn-social" onclick="App.handleSignup()">
            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 12 5.04c1.73 0 3.3.6 4.53 1.58l3.37-3.37A11.95 11.95 0 0 0 12 0 12 12 0 0 0 .46 8.09l4.81 3.67z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63l3.87 3A11.93 11.93 0 0 0 23.49 12.27z"/><path fill="#FBBC05" d="M5.27 14.24A7.12 7.12 0 0 1 4.89 12c0-.78.14-1.54.38-2.24L.46 8.09A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l3.98-3.16z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3a7.18 7.18 0 0 1-4.07 1.17 7.08 7.08 0 0 1-6.73-4.86l-4.81 3.76A12 12 0 0 0 12 24z"/></svg>
            Google
          </button>
          <button class="btn-social" onclick="App.handleSignup()">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="white"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
            Apple
          </button>
        </div>
      </div>

      <div class="auth-footer">
        Already have an account? <a href="#" onclick="App.navigate('login'); return false;">Sign In</a>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. LOGIN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenLogin() {
  return `
    <div class="screen screen-auth" id="screen-login">
      <div class="auth-header stagger-in">
        <div class="auth-logo">${ICONS.shield}</div>
        <h2>Welcome Back</h2>
        <p class="text-muted">Sign in to manage your home</p>
      </div>

      <div class="auth-form stagger-in">
        <div class="input-group">
          <label>Email Address</label>
          <input class="input-field" type="email" placeholder="alex@email.com" id="login-email" />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input class="input-field" type="password" placeholder="••••••••" id="login-pass" />
        </div>

        <p style="text-align:right; margin-top: -4px;">
          <a href="#" class="text-sm" onclick="return false;">Forgot password?</a>
        </p>

        <button class="btn btn-primary btn-full btn-lg mt-sm" onclick="App.handleLogin()">
          Sign In
        </button>

        <div class="divider">
          <span>or continue with</span>
        </div>

        <div style="display:flex; gap:var(--space-md);">
          <button class="btn-social" onclick="App.handleLogin()">
            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 12 5.04c1.73 0 3.3.6 4.53 1.58l3.37-3.37A11.95 11.95 0 0 0 12 0 12 12 0 0 0 .46 8.09l4.81 3.67z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63l3.87 3A11.93 11.93 0 0 0 23.49 12.27z"/><path fill="#FBBC05" d="M5.27 14.24A7.12 7.12 0 0 1 4.89 12c0-.78.14-1.54.38-2.24L.46 8.09A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l3.98-3.16z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3a7.18 7.18 0 0 1-4.07 1.17 7.08 7.08 0 0 1-6.73-4.86l-4.81 3.76A12 12 0 0 0 12 24z"/></svg>
            Google
          </button>
          <button class="btn-social" onclick="App.handleLogin()">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="white"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
            Apple
          </button>
        </div>
      </div>

      <div class="auth-footer">
        Don't have an account? <a href="#" onclick="App.navigate('signup'); return false;">Sign Up</a>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. ZIP CODE ENTRY
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenZipCode() {
  return `
    <div class="screen screen-zip" id="screen-zip">
      <div class="zip-illustration stagger-in" style="animation-delay:0ms;">
        🏡
      </div>

      <div class="zip-content stagger-in">
        <h2>Where's your new home?</h2>
        <p class="text-muted mt-sm">Enter your zip code and we'll find the best utilities and services in your area.</p>
      </div>

      <div class="zip-input-wrap stagger-in">
        <input class="input-field input-zip" type="text" placeholder="00000" maxlength="5"
               id="zip-input" oninput="App.onZipInput(this)" />
      </div>

      <div class="progress-dots">
        <div class="progress-dot active"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
      </div>

      <div class="zip-actions stagger-in">
        <button class="btn btn-primary btn-full btn-lg" id="zip-continue" onclick="App.navigate('internet')">
          Continue
        </button>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. INTERNET PROVIDERS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenInternet() {
  const providers = DATA.internetProviders;
  return `
    <div class="screen screen-providers" id="screen-internet">
      <div class="providers-header stagger-in">
        <div class="step-label">
          <span class="step-num">1</span>
          <span>Step 1 of 3</span>
        </div>
        <h2>Choose Internet</h2>
        <p class="text-muted">Select a provider for high-speed internet.</p>
      </div>

      <div class="progress-dots mb-lg">
        <div class="progress-dot"></div>
        <div class="progress-dot active"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
      </div>

      <div class="providers-list stagger-in">
        ${providers.map(p => `
          <div class="provider-card ${p.recommended ? 'card-accent' : ''}" onclick="App.selectProvider(this, '${p.id}')" data-id="${p.id}">
            <div class="provider-icon" style="background:${p.iconBg}"><img src="${p.logo}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.name.charAt(0)}'"></div>
            <div class="provider-info">
              <h4>${p.name} ${p.recommended ? '<span class="badge badge-recommended">Recommended</span>' : ''}</h4>
              <p>${p.speed} · ${p.description}</p>
            </div>
            <div class="provider-price">${p.price}</div>
            <div class="check-circle">${ICONS.check}</div>
          </div>
        `).join('')}
      </div>

      <div class="providers-footer">
        <button class="btn btn-primary btn-full btn-lg" onclick="App.navigate('utilities')">
          Continue
        </button>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. WATER & ELECTRIC
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenUtilities() {
  return `
    <div class="screen screen-providers" id="screen-utilities">
      <div class="providers-header stagger-in">
        <div class="step-label">
          <span class="step-num">2</span>
          <span>Step 2 of 3</span>
        </div>
        <h2>Water & Electric</h2>
        <p class="text-muted">Confirm your local utility providers.</p>
      </div>

      <div class="progress-dots mb-lg">
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot active"></div>
        <div class="progress-dot"></div>
      </div>

      <div class="providers-list stagger-in">
        <div class="provider-group">
          <p class="text-sm text-muted mb-md" style="padding:0 0 4px;font-weight:600;color:var(--text-secondary);">💧 Water</p>
          ${DATA.waterProviders.map(p => `
            <div class="provider-card" onclick="App.selectProvider(this, '${p.id}')" data-id="${p.id}">
              <div class="provider-icon" style="background:${p.iconBg}"><img src="${p.logo}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.name.charAt(0)}'"></div>
              <div class="provider-info">
                <h4>${p.name}</h4>
                <p>${p.description}</p>
              </div>
              <div class="provider-price">${p.price}</div>
              <div class="check-circle">${ICONS.check}</div>
            </div>
          `).join('')}
        </div>

        <div class="provider-group" style="margin-top: var(--space-lg);">
          <p class="text-sm text-muted mb-md" style="padding:0 0 4px;font-weight:600;color:var(--text-secondary);">⚡ Electric</p>
          ${DATA.electricProviders.map(p => `
            <div class="provider-card" onclick="App.selectProvider(this, '${p.id}')" data-id="${p.id}">
              <div class="provider-icon" style="background:${p.iconBg}"><img src="${p.logo}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.name.charAt(0)}'"></div>
              <div class="provider-info">
                <h4>${p.name}</h4>
                <p>${p.description}</p>
              </div>
              <div class="provider-price">${p.price}</div>
              <div class="check-circle">${ICONS.check}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="providers-footer">
        <button class="btn btn-primary btn-full btn-lg" onclick="App.navigate('security')">
          Continue
        </button>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 7. SECURITY SYSTEMS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenSecurity() {
  const providers = DATA.securityProviders;
  return `
    <div class="screen screen-providers" id="screen-security">
      <div class="providers-header stagger-in">
        <div class="step-label">
          <span class="step-num">3</span>
          <span>Step 3 of 3</span>
        </div>
        <h2>Home Security</h2>
        <p class="text-muted">Protect your new home with a security system.</p>
      </div>

      <div class="progress-dots mb-lg">
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot"></div>
        <div class="progress-dot active"></div>
      </div>

      <div class="providers-list stagger-in">
        ${providers.map(p => `
          <div class="provider-card ${p.recommended ? 'card-accent' : ''}" onclick="App.selectProvider(this, '${p.id}')" data-id="${p.id}">
            <div class="provider-icon" style="background:${p.iconBg}"><img src="${p.logo}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.name.charAt(0)}'"></div>
            <div class="provider-info">
              <h4>${p.name} ${p.recommended ? '<span class="badge badge-recommended">Top Pick</span>' : ''}</h4>
              <p>${p.features.join(' \u00B7 ')}</p>
            </div>
            <div class="provider-price">${p.price}</div>
            <div class="check-circle">${ICONS.check}</div>
          </div>
        `).join('')}
      </div>

      <div class="providers-footer">
        <button class="btn btn-primary btn-full btn-lg" onclick="App.navigate('dashboard')">
          Finish Setup
        </button>
        <button class="btn btn-ghost btn-full mt-sm" onclick="App.navigate('dashboard')">
          Skip for now
        </button>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 8. DASHBOARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenDashboard() {
  const m = DATA.mortgage;
  return `
    <div class="screen screen-dashboard" id="screen-dashboard">

      <div class="dash-greeting">
        <div class="greeting-row">
          <div class="greeting-text">
            <h2>Hi, Alex 👋</h2>
            <p class="text-muted">Welcome to your home hub</p>
          </div>
          <div class="avatar" onclick="App.navigate('account')">AJ</div>
        </div>
      </div>

      <!-- Mortgage Card -->
      <div class="dash-section stagger-in">
        <div class="mortgage-card">
          <div class="mc-label">Mortgage ID</div>
          <div class="mc-id">${m.id}</div>
          <div class="mc-row">
            <div class="mc-detail">
              Lender
              <strong>${m.lender}</strong>
            </div>
            <div class="mc-detail" style="text-align:right">
              Next Payment
              <strong>${m.nextDue}</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="dash-section">
        <div class="section-header">
          <h3>Pay Bills</h3>
          <span class="see-all">View All</span>
        </div>
        <div class="quick-action-grid stagger-in">
          ${DATA.bills.map(b => `
            <div class="quick-tile" onclick="alert('Opening ${b.label} payment…')">
              <div class="tile-icon" style="background:${b.color}22; color:${b.color}">${b.icon}</div>
              <span class="tile-label">${b.label}</span>
              <span class="tile-amount">${b.amount}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="dash-section">
        <div class="section-header">
          <h3>Recent Activity</h3>
          <span class="see-all">See All</span>
        </div>
        <div class="card stagger-in">
          ${DATA.recentActivity.map(a => `
            <div class="activity-item">
              <div class="activity-icon" style="background:${a.iconBg}22; color:${a.iconBg}">${a.icon}</div>
              <div class="activity-info">
                <h4>${a.title}</h4>
                <p>${a.date}</p>
              </div>
              <span class="activity-amount ${a.type}">${a.amount}</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${renderBottomNav('home')}
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9. SERVICES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenServices() {
  return `
    <div class="screen screen-services" id="screen-services">
      <div class="services-header stagger-in">
        <h2>Home Services</h2>
        <p class="text-muted">Trusted professionals near you</p>
      </div>

      <div class="services-search">
        <div class="search-input-wrap">
          ${ICONS.search}
          <input class="input-field" type="text" placeholder="Search services…" />
        </div>
      </div>

      <div class="services-content">
        <div class="service-grid stagger-in">
          ${DATA.serviceCategories.map(cat => `
            <div class="service-category" onclick="App.navigate('service-detail', '${cat.id}')">
              <span class="cat-icon">${cat.icon}</span>
              <span class="cat-name">${cat.name}</span>
              <span class="cat-count">${cat.count} providers</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${renderBottomNav('services')}
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9b. SERVICE DETAIL (companies list)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenServiceDetail(categoryId) {
  const cat = DATA.serviceCategories.find(c => c.id === categoryId);
  const companies = DATA.companies[categoryId] || [];

  return `
    <div class="screen screen-service-detail" id="screen-service-detail">
      <div class="top-bar">
        <button class="back-btn" onclick="App.navigate('services')">${ICONS.back}</button>
        <h3>${cat ? cat.name : 'Services'}</h3>
        <div style="width:36px"></div>
      </div>

      <div class="service-detail-content stagger-in">
        ${companies.map(c => `
          <div class="company-card">
            <div class="company-header">
              <div class="company-avatar" style="background:${c.avatarBg}"><img src="${c.logo}" alt="${c.name}" onerror="this.style.display='none';this.parentElement.textContent='${c.name.charAt(0)}'"></div>
              <div class="company-meta">
                <h4>${c.name}</h4>
                <div class="company-detail">
                  <span class="stars">${renderStars(c.rating)}</span>
                  <span class="rating-text">${c.rating} (${c.reviews})</span>
                </div>
              </div>
            </div>
            <p class="company-desc">${c.description}</p>
            <div class="company-footer">
              <span class="company-price">Price: <strong>${c.price}</strong></span>
              <button class="btn btn-primary btn-sm" onclick="alert('Calling ${c.phone}…')">
                ${ICONS.phone} Call
              </button>
            </div>
          </div>
        `).join('')}
      </div>

      ${renderBottomNav('services')}
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 10. ACCOUNT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function screenAccount() {
  return `
    <div class="screen screen-account" id="screen-account">
      <div class="account-header stagger-in">
        <div class="account-avatar">AJ</div>
        <h2>Alex Johnson</h2>
        <p class="text-muted">alex.johnson@email.com</p>
        <span class="badge badge-accent mt-md" style="margin-top:12px;display:inline-flex;">✦ Premium Member</span>
      </div>

      <div class="account-section stagger-in">
        <h4>General</h4>
        <div class="account-card">
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">👤</div>
              <span class="setting-label">Edit Profile</span>
            </div>
            <span class="setting-arrow">${ICONS.chevronRight}</span>
          </div>
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">🏠</div>
              <span class="setting-label">Home Address</span>
            </div>
            <span class="setting-arrow">${ICONS.chevronRight}</span>
          </div>
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">🔔</div>
              <span class="setting-label">Notifications</span>
            </div>
            <div class="toggle on" onclick="this.classList.toggle('on')"></div>
          </div>
        </div>
      </div>

      <div class="account-section stagger-in">
        <h4>Preferences</h4>
        <div class="account-card">
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">🌙</div>
              <span class="setting-label">Dark Mode</span>
            </div>
            <div class="toggle on" onclick="this.classList.toggle('on')"></div>
          </div>
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">🔐</div>
              <span class="setting-label">Security & Privacy</span>
            </div>
            <span class="setting-arrow">${ICONS.chevronRight}</span>
          </div>
          <div class="setting-item">
            <div class="setting-left">
              <div class="setting-icon">❓</div>
              <span class="setting-label">Help & Support</span>
            </div>
            <span class="setting-arrow">${ICONS.chevronRight}</span>
          </div>
        </div>
      </div>

      <button class="sign-out-btn" onclick="App.navigate('welcome')">Sign Out</button>

      ${renderBottomNav('account')}
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// BOTTOM NAV
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderBottomNav(active) {
  const tabs = [
    { id: 'home', label: 'Home', icon: ICONS.home, screen: 'dashboard' },
    { id: 'services', label: 'Services', icon: ICONS.grid, screen: 'services' },
    { id: 'account', label: 'Account', icon: ICONS.user, screen: 'account' },
  ];

  return `
    <nav class="bottom-nav">
      ${tabs.map(t => `
        <button class="nav-item ${active === t.id ? 'active' : ''}" onclick="App.navigate('${t.screen}')">
          ${t.icon}
          <span>${t.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}
