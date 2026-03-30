// app.js — Main SPA controller
const App = {
  screens: ['login', 'dashboard', 'stage-select', 'quiz', 'stats', 'wrong', 'profile'],
  currentScreen: 'login',

  init() {
    Storage.load();
    const user = Storage.getUser();
    if (user) {
      this.showScreen('dashboard');
      Dashboard.render();
      this._updateTopBar(user);
    } else {
      this.showScreen('login');
    }
    this._setupNav();
  },

  showScreen(name) {
    this.currentScreen = name;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('screen-' + name);
    if (el) el.classList.add('active');
    // Update nav
    document.querySelectorAll('.bottom-nav button').forEach(b => {
      b.classList.toggle('active', b.dataset.screen === name);
    });
    // Show/hide nav
    const showNav = ['dashboard', 'stats', 'wrong', 'profile'].includes(name);
    document.getElementById('bottomNav').style.display = showNav ? 'flex' : 'none';
  },

  _setupNav() {
    document.querySelectorAll('.bottom-nav button').forEach(btn => {
      btn.addEventListener('click', () => {
        const screen = btn.dataset.screen;
        this.showScreen(screen);
        if (screen === 'dashboard') Dashboard.render();
        else if (screen === 'stats') Dashboard.showStats();
        else if (screen === 'wrong') Dashboard.showWrongNotes();
        else if (screen === 'profile') this._showProfile();
      });
    });
  },

  _updateTopBar(user) {
    const avatar = document.getElementById('userAvatar');
    const loginBtn = document.getElementById('loginBtnTop');
    if (user) {
      if (avatar) {
        avatar.classList.remove('hidden');
        if (user.photo) avatar.querySelector('img').src = user.photo;
        else avatar.querySelector('img').style.display = 'none';
      }
      if (loginBtn) loginBtn.classList.add('hidden');
    }
  },

  loginAsGuest() {
    const user = { name: '학생', email: 'guest', photo: null, provider: 'guest' };
    Storage.setUser(user);
    Storage.updateStreak();
    this.showScreen('dashboard');
    Dashboard.render();
    this._updateTopBar(user);
  },

  loginWithGoogle() {
    // Placeholder — real Firebase Auth would go here
    const user = { name: 'Google 학생', email: 'student@gmail.com', photo: null, provider: 'google' };
    Storage.setUser(user);
    Storage.updateStreak();
    this.showScreen('dashboard');
    Dashboard.render();
    this._updateTopBar(user);
  },

  loginWithApple() {
    const user = { name: 'Apple 학생', email: 'student@icloud.com', photo: null, provider: 'apple' };
    Storage.setUser(user);
    Storage.updateStreak();
    this.showScreen('dashboard');
    Dashboard.render();
    this._updateTopBar(user);
  },

  logout() {
    Storage.logout();
    this.showScreen('login');
    const avatar = document.getElementById('userAvatar');
    const loginBtn = document.getElementById('loginBtnTop');
    if (avatar) avatar.classList.add('hidden');
    if (loginBtn) loginBtn.classList.remove('hidden');
  },

  _showProfile() {
    const area = document.getElementById('profileArea');
    const user = Storage.getUser() || { name: '게스트', email: '-' };
    const reports = Storage.data.reports || [];
    area.innerHTML = `
      <div class="profile-section">
        <div class="profile-header">
          <div class="profile-avatar">${user.name.charAt(0)}</div>
          <div>
            <div class="profile-name">${user.name}</div>
            <div class="profile-email">${user.email}</div>
          </div>
        </div>
        <div class="profile-actions">
          <button onclick="Dashboard.showStats()">📊 학습 통계 보기</button>
          <button onclick="Dashboard.showWrongNotes()">📝 오답 노트</button>
          <button onclick="App._showReports()">⚠️ 내 오류 신고 (${reports.length}건)</button>
          <button onclick="if(confirm('모든 학습 데이터가 초기화됩니다. 계속하시겠습니까?')){Storage.resetAll();App.showScreen('login');}" class="logout-btn">🗑️ 데이터 초기화</button>
          <button onclick="App.logout()" class="logout-btn">🚪 로그아웃</button>
        </div>
      </div>`;
  },

  _showReports() {
    const reports = Storage.data.reports || [];
    const area = document.getElementById('profileArea');
    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <button onclick="App._showProfile()" style="background:none;color:var(--text);font-size:1.2rem;padding:4px 8px;border:none;cursor:pointer;">←</button>
        <div style="font-size:1.1rem;font-weight:600;">⚠️ 내 오류 신고 (${reports.length}건)</div>
      </div>
      ${reports.length === 0 ? '<div style="text-align:center;color:var(--text2);padding:40px;">신고한 오류가 없습니다.</div>' :
        reports.slice().reverse().map(r => {
          const q = QUESTIONS.find(qq => qq.id === r.qId);
          const d = new Date(r.date);
          const typeLabels = { wrong_answer: '정답 오류', wrong_question: '문제 오류', typo: '오타', hint_wrong: '힌트 오류', other: '기타' };
          return `<div class="glass" style="padding:14px;margin-bottom:8px;border-radius:var(--radius-sm);border-left:4px solid var(--warn);">
            <div style="font-size:.75rem;color:var(--warn);margin-bottom:4px;">${typeLabels[r.type] || r.type} · ${d.getMonth()+1}/${d.getDate()}</div>
            <div style="font-size:.85rem;margin-bottom:6px;">${q ? q.q.substring(0, 50) + '...' : r.qId}</div>
            <div style="font-size:.82rem;color:var(--text2);">${r.detail}</div>
          </div>`;
        }).join('')
      }`;
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());
