// dashboard.js — Dashboard, stats, stage selector, wrong notes
const Dashboard = {
  render() {
    const area = document.getElementById('dashboardArea');
    const overall = Storage.getOverallProgress();
    const streak = Storage.data.streak.count;

    area.innerHTML = `
      <div class="dash-hero glass">
        <div class="belt-icon">🥋</div>
        <h2>유도 갈색 띠</h2>
        <p>3급 심사 준비</p>
        <div class="progress-ring-wrap">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--primary)"/><stop offset="100%" stop-color="var(--gold)"/></linearGradient></defs>
            <circle class="ring-bg" cx="80" cy="80" r="68"/>
            <circle class="ring-fg" cx="80" cy="80" r="68" stroke-dasharray="${2 * Math.PI * 68}" stroke-dashoffset="${2 * Math.PI * 68 * (1 - overall / 100)}"/>
          </svg>
          <div class="ring-text">
            <div class="ring-pct">${overall}%</div>
            <div class="ring-label">전체 진행률</div>
          </div>
        </div>
      </div>

      <div class="streak-card">
        <div class="streak-fire">🔥</div>
        <div class="streak-num">${streak}</div>
        <div class="streak-label">연속 학습일</div>
      </div>

      <h3 style="font-size:1rem;font-weight:600;margin-bottom:12px;padding:0 4px;">카테고리별 학습</h3>
      <div class="cat-grid" id="catGrid"></div>

      ${this._renderExamButton()}
    `;

    this._renderCatCards();
  },

  _renderCatCards() {
    const grid = document.getElementById('catGrid');
    grid.innerHTML = CATEGORIES.map((cat, i) => {
      const highest = Storage.getHighestStage(cat.id);
      const pct = (highest / 5 * 100);
      const complete = highest >= 5;
      return `
        <div class="cat-card glass" style="--cat-color:${cat.color}" onclick="Dashboard.openCategory('${cat.id}')">
          <div class="cat-icon">${cat.icon}</div>
          <div class="cat-info">
            <div class="cat-name">${cat.name}</div>
            <div class="cat-progress">
              <div class="cat-bar"><div class="cat-bar-fill" style="width:${pct}%;background:${cat.color};"></div></div>
              <span>Stage ${highest}/5</span>
            </div>
          </div>
          ${complete ? '<span class="cat-check">✅</span>' : ''}
        </div>`;
    }).join('');
  },

  _renderExamButton() {
    const allDone = CATEGORIES.every(c => Storage.getHighestStage(c.id) >= 4);
    const exams = Storage.data.examHistory;
    const bestScore = exams.length ? Math.max(...exams.map(e => e.score)) : null;

    return `
      <div style="margin-top:20px;padding:0 4px;">
        <div class="glass" style="padding:20px;text-align:center;border:2px solid ${allDone ? 'var(--gold)' : 'var(--border)'};">
          <div style="font-size:2rem;margin-bottom:8px;">🏆</div>
          <div style="font-weight:700;font-size:1.1rem;margin-bottom:4px;">최종 모의시험</div>
          <div style="font-size:.85rem;color:var(--text2);margin-bottom:12px;">
            전 범위 빈칸 채우기 · 70점 이상 합격
            ${bestScore !== null ? `<br>최고 점수: <strong style="color:${bestScore >= 70 ? 'var(--success)' : 'var(--danger)'}">${bestScore}점</strong>` : ''}
          </div>
          <button class="submit-btn" style="width:100%;${!allDone ? 'opacity:.4;' : 'animation:glow 2s infinite;'}" ${!allDone ? 'disabled' : ''} onclick="Quiz.startExam()">
            ${allDone ? '🏆 시험 시작' : '🔒 Stage 4까지 모두 완료 필요'}
          </button>
        </div>
      </div>`;
  },

  openCategory(catId) {
    App.showScreen('stage-select');
    this.renderStageSelect(catId);
  },

  renderStageSelect(catId) {
    const cat = CATEGORIES.find(c => c.id === catId);
    const area = document.getElementById('stageSelectArea');
    const highest = Storage.getHighestStage(catId);
    const stages = [
      { num: 1, label: '📖 개념 학습 (Flashcard)', desc: '카드를 넘기며 개념 익히기', pass: '모든 카드 학습' },
      { num: 2, label: '📝 4지선다 퀴즈', desc: '보기 중 정답 선택', pass: '80% 이상' },
      { num: 3, label: '✏️ 빈칸 채우기 (힌트)', desc: '초성 힌트와 함께 직접 입력', pass: '70% 이상' },
      { num: 4, label: '🔥 실전 연습', desc: '힌트 없이 + 시간 제한 30초', pass: '70% 이상' },
      { num: 5, label: '⚫ 카테고리 마스터', desc: '힌트 없이 전체 복습', pass: '70% 이상' },
    ];

    const stageColors = ['var(--success)', 'var(--gold)', 'var(--warn)', 'var(--danger)', '#333'];

    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <button class="back-btn" onclick="App.showScreen('dashboard');Dashboard.render()" style="background:none;color:var(--text);font-size:1.2rem;padding:4px 8px;">←</button>
        <div>
          <div style="font-size:1.4rem;">${cat.icon} ${cat.name}</div>
          <div style="font-size:.85rem;color:var(--text2);">단계를 선택하세요</div>
        </div>
      </div>
      <div class="stage-selector">
        <div class="stage-list">
          ${stages.map(s => {
            const completed = Storage.getStageComplete(catId, 'stage' + s.num);
            const locked = s.num > highest + 1;
            const score = Storage.data.scores?.[catId]?.['stage' + s.num];
            return `
              <button class="stage-btn ${completed ? 'completed' : ''} ${locked ? 'locked' : ''}"
                onclick="Quiz.start('${catId}', ${s.num})">
                <div class="stage-num" style="background:${completed ? 'var(--success)' : locked ? 'var(--card)' : stageColors[s.num - 1]};color:${locked ? 'var(--text3)' : '#fff'};">
                  ${completed ? '✓' : locked ? '🔒' : s.num}
                </div>
                <div class="stage-detail">
                  ${s.label}
                  <small>${s.desc} · 통과: ${s.pass}${score ? ` · 최고: ${score}점` : ''}</small>
                </div>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  },

  showStats() {
    App.showScreen('stats');
    const area = document.getElementById('statsArea');
    const wrongNotes = Storage.getWrongNotes();
    const exams = Storage.data.examHistory;

    const totalQ = QUESTIONS.length;
    const wrongCount = wrongNotes.length;
    const bestExam = exams.length ? Math.max(...exams.map(e => e.score)) : '-';
    const examCount = exams.length;

    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <button class="back-btn" onclick="App.showScreen('dashboard');Dashboard.render()" style="background:none;color:var(--text);font-size:1.2rem;padding:4px 8px;">←</button>
        <div style="font-size:1.1rem;font-weight:600;">📊 학습 통계</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card glass"><div class="stat-value" style="color:var(--primary)">${Storage.getOverallProgress()}%</div><div class="stat-label">전체 진행률</div></div>
        <div class="stat-card glass"><div class="stat-value" style="color:var(--gold)">${Storage.data.streak.count}</div><div class="stat-label">연속 학습일</div></div>
        <div class="stat-card glass"><div class="stat-value" style="color:var(--danger)">${wrongCount}</div><div class="stat-label">오답 문제</div></div>
        <div class="stat-card glass"><div class="stat-value" style="color:var(--success)">${bestExam}</div><div class="stat-label">최고 시험 점수</div></div>
      </div>

      <h3 style="font-size:1rem;font-weight:600;margin:20px 0 12px;">카테고리별 진행</h3>
      ${CATEGORIES.map(cat => {
        const h = Storage.getHighestStage(cat.id);
        const p = (h / 5 * 100);
        return `<div class="glass" style="padding:12px 16px;margin-bottom:8px;border-radius:var(--radius-sm);">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:.9rem;">${cat.icon} ${cat.name}</span>
            <span style="font-size:.85rem;color:var(--text2);">Stage ${h}/5</span>
          </div>
          <div style="height:6px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden;">
            <div style="height:100%;width:${p}%;background:${cat.color};border-radius:3px;transition:width .6s;"></div>
          </div>
        </div>`;
      }).join('')}

      ${exams.length ? `
        <h3 style="font-size:1rem;font-weight:600;margin:20px 0 12px;">모의시험 기록</h3>
        ${exams.slice(-5).reverse().map(e => {
          const d = new Date(e.date);
          return `<div class="glass" style="padding:12px 16px;margin-bottom:8px;border-radius:var(--radius-sm);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:.85rem;color:var(--text2);">${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}</span>
            <span style="font-weight:700;color:${e.passed ? 'var(--success)' : 'var(--danger)'};">${e.score}점 ${e.passed ? '✅' : '❌'}</span>
          </div>`;
        }).join('')}
      ` : ''}
    `;
  },

  showWrongNotes() {
    App.showScreen('wrong');
    const area = document.getElementById('wrongArea');
    const notes = Storage.getWrongNotes();

    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
        <button class="back-btn" onclick="App.showScreen('dashboard');Dashboard.render()" style="background:none;color:var(--text);font-size:1.2rem;padding:4px 8px;">←</button>
        <div style="font-size:1.1rem;font-weight:600;">📝 오답 노트 (${notes.length})</div>
      </div>
      ${notes.length === 0 ? '<div style="text-align:center;color:var(--text2);padding:40px;">아직 틀린 문제가 없어요! 🎉</div>' :
        `<div class="wrong-list">${notes.map(n => {
          const q = QUESTIONS.find(qq => qq.id === n.qId);
          if (!q) return '';
          const cat = CATEGORIES.find(c => c.id === q.cat);
          return `<div class="wrong-item glass">
            <div style="font-size:.75rem;color:${cat?.color || 'var(--text2)'};margin-bottom:4px;">${cat?.icon || ''} ${cat?.name || ''}</div>
            <div class="wrong-q">${q.q.replace(/____/g, '____')}</div>
            <div class="wrong-a">정답: ${Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}</div>
            <div class="wrong-count">틀린 횟수: ${n.wrongCount}회</div>
          </div>`;
        }).join('')}</div>`
      }
    `;
  }
};
