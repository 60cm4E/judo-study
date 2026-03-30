// quiz.js — Quiz engine for all 5 stages
const Quiz = {
  currentCat: null,
  currentStage: null,
  questions: [],
  currentIdx: 0,
  answers: [],
  timer: null,
  timeLeft: 0,
  hintUsed: false,

  start(catId, stage) {
    this.currentCat = catId;
    this.currentStage = stage;
    this.currentIdx = 0;
    this.answers = [];
    this.hintUsed = false;
    this.questions = QUESTIONS.filter(q => q.cat === catId).map(q => ({...q}));
    // Shuffle for stages 2+
    if (stage >= 2) this.questions = this._shuffle(this.questions);
    App.showScreen('quiz');
    this.render();
  },

  startExam() {
    this.currentCat = 'exam';
    this.currentStage = 5;
    this.currentIdx = 0;
    this.answers = [];
    this.hintUsed = false;
    this.questions = this._shuffle([...QUESTIONS]).slice(0, 30);
    App.showScreen('quiz');
    this.render();
  },

  render() {
    const area = document.getElementById('quizArea');
    const q = this.questions[this.currentIdx];
    if (!q) { this.showResults(); return; }

    const total = this.questions.length;
    const pct = ((this.currentIdx) / total * 100).toFixed(0);

    if (this.currentStage === 1) { this._renderFlashcard(area, q); return; }

    const timerHtml = (this.currentStage >= 4) ? `<div class="quiz-timer" id="timerDisplay">⏱ 30s</div>` : '';

    area.innerHTML = `
      <div class="quiz-header">
        <button class="back-btn" onclick="Quiz.quit()" style="background:none;color:var(--text);font-size:1.1rem;padding:4px 8px;">←</button>
        <div class="quiz-progress">
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
          <div class="quiz-progress-text">${this.currentIdx + 1} / ${total}</div>
        </div>
        ${timerHtml}
      </div>
      <div class="quiz-card glass">
        <div class="q-label">${this._stageLabel()}</div>
        <div class="q-text">${this._formatQuestion(q)}</div>
      </div>
      ${this.currentStage === 2 ? this._renderChoices(q) : this._renderInput(q)}
      <div id="feedbackArea"></div>
      <div class="quiz-actions hidden" id="quizActions">
        <button class="next-btn" onclick="Quiz.next()">다음 →</button>
        <button class="report-btn" onclick="Report.open('${q.id}')">⚠️ 오류신고</button>
      </div>
    `;

    if (this.currentStage >= 4) this._startTimer();
    // Focus input
    setTimeout(() => { const inp = document.querySelector('.answer-input'); if (inp) inp.focus(); }, 100);
  },

  _renderFlashcard(area, q) {
    const total = this.questions.length;
    const allAnswers = Array.isArray(q.answer) ? q.answer.join(', ') : q.answer;
    area.innerHTML = `
      <div class="quiz-header">
        <button class="back-btn" onclick="Quiz.quit()" style="background:none;color:var(--text);font-size:1.1rem;padding:4px 8px;">←</button>
        <div class="quiz-progress">
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${(this.currentIdx/total*100).toFixed(0)}%"></div></div>
          <div class="quiz-progress-text">${this.currentIdx + 1} / ${total}</div>
        </div>
      </div>
      <div class="flashcard" onclick="this.querySelector('.flashcard-inner').classList.toggle('flipped')">
        <div class="flashcard-inner glass">
          <div class="flashcard-front">
            <div class="fc-q">${q.q.replace(/____/g, '❓')}</div>
            <div class="fc-tap" style="margin-top:16px;">👆 탭하여 정답 보기</div>
          </div>
          <div class="flashcard-back">
            <div class="fc-a">${allAnswers}</div>
            <div class="fc-explain">${q.explanation || ''}</div>
          </div>
        </div>
      </div>
      <div class="fc-actions">
        <button class="fc-btn again" onclick="Quiz.fcMark(false)">✗ 다시 볼래요</button>
        <button class="fc-btn know" onclick="Quiz.fcMark(true)">✓ 알았어요</button>
      </div>
      <div style="text-align:center;margin-top:8px;">
        <button class="report-btn" onclick="Report.open('${q.id}')">⚠️ 오류신고</button>
      </div>
    `;
  },

  fcMark(known) {
    this.answers.push({ qId: this.questions[this.currentIdx].id, correct: known });
    this.currentIdx++;
    this.render();
  },

  _renderChoices(q) {
    const correct = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    const pool = DISTRACTOR_POOL[q.cat] || [];
    let options = [correct];
    const filtered = pool.filter(d => d !== correct);
    const shuffled = this._shuffle([...filtered]);
    options.push(...shuffled.slice(0, 3));
    options = this._shuffle(options);

    const letters = ['가','나','다','라'];
    return `<div class="choices">${options.map((opt, i) =>
      `<button class="choice-btn" data-answer="${opt}" onclick="Quiz.selectChoice(this,'${this._esc(correct)}')">
        <span class="choice-letter">${letters[i]}</span>${opt}
      </button>`
    ).join('')}</div>`;
  },

  _renderInput(q) {
    const isMulti = q.type === 'multi';
    const hintBtn = (this.currentStage === 3) ?
      `<button class="hint-btn" onclick="Quiz.showHint()">💡 힌트 보기</button><div class="hint-box hidden" id="hintBox">초성 힌트: ${q.hint}</div>` : '';

    if (isMulti) {
      const count = Array.isArray(q.answer) ? q.answer.length : 1;
      let inputs = '';
      for (let i = 0; i < count; i++) {
        inputs += `<input type="text" class="answer-input" placeholder="답 ${i+1}" data-idx="${i}" onkeydown="if(event.key==='Enter')Quiz.submitAnswer()">`;
      }
      return `${hintBtn}<div class="answer-area"><div class="multi-inputs">${inputs}</div>
        <div style="margin-top:10px;"><button class="submit-btn" onclick="Quiz.submitAnswer()">확인</button></div></div>`;
    }

    return `${hintBtn}<div class="answer-area"><div class="answer-input-wrap">
      <input type="text" class="answer-input" id="answerInput" placeholder="정답을 입력하세요" onkeydown="if(event.key==='Enter')Quiz.submitAnswer()">
      <button class="submit-btn" onclick="Quiz.submitAnswer()">확인</button></div></div>`;
  },

  showHint() {
    this.hintUsed = true;
    document.getElementById('hintBox')?.classList.remove('hidden');
  },

  selectChoice(btn, correctAnswer) {
    if (btn.parentElement.querySelector('.correct,.wrong')) return;
    const selected = btn.dataset.answer;
    const isCorrect = selected === correctAnswer;
    const q = this.questions[this.currentIdx];

    btn.parentElement.querySelectorAll('.choice-btn').forEach(b => {
      if (b.dataset.answer === correctAnswer) b.classList.add('correct');
      else if (b === btn && !isCorrect) b.classList.add('wrong');
      b.style.pointerEvents = 'none';
    });

    this._handleResult(isCorrect, q, correctAnswer);
  },

  submitAnswer() {
    const q = this.questions[this.currentIdx];
    if (q.type === 'multi' && Array.isArray(q.answer)) {
      const inputs = document.querySelectorAll('.multi-inputs .answer-input');
      const userAnswers = Array.from(inputs).map(inp => inp.value.trim()).filter(Boolean);

      if (userAnswers.length === 0) return;

      const correctSet = q.answer.map(a => a.replace(/\s/g, '').toLowerCase());
      let matchCount = 0;
      userAnswers.forEach(ua => {
        const normalized = ua.replace(/\s/g, '').toLowerCase();
        if (correctSet.includes(normalized)) matchCount++;
        // Check altAnswers
        if (q.altAnswers) {
          q.altAnswers.forEach(altGroup => {
            if (Array.isArray(altGroup)) {
              const altSet = altGroup.map(a => a.replace(/\s/g, '').toLowerCase());
              if (altSet.includes(normalized)) matchCount++;
            }
          });
        }
      });

      const isCorrect = matchCount >= correctSet.length;
      inputs.forEach(inp => inp.classList.add(isCorrect ? 'correct' : 'wrong'));
      this._handleResult(isCorrect, q, q.answer.join(', '));
    } else {
      const input = document.getElementById('answerInput');
      if (!input || !input.value.trim()) return;
      const userAnswer = input.value.trim().replace(/\s/g, '').toLowerCase();
      const correctAnswer = (Array.isArray(q.answer) ? q.answer[0] : q.answer).replace(/\s/g, '').toLowerCase();
      let isCorrect = userAnswer === correctAnswer;

      if (!isCorrect && q.altAnswers) {
        isCorrect = q.altAnswers.some(alt => {
          const a = (typeof alt === 'string' ? alt : '').replace(/\s/g, '').toLowerCase();
          return a === userAnswer;
        });
      }

      input.classList.add(isCorrect ? 'correct' : 'wrong');
      input.disabled = true;
      this._handleResult(isCorrect, q, Array.isArray(q.answer) ? q.answer[0] : q.answer);
    }
  },

  _handleResult(isCorrect, q, correctAnswer) {
    this._stopTimer();
    this.answers.push({ qId: q.id, correct: isCorrect });
    if (!isCorrect) Storage.addWrong(q.id);

    const fb = document.getElementById('feedbackArea');
    fb.innerHTML = `<div class="feedback ${isCorrect ? 'correct' : 'wrong'} fade-in">
      <div class="fb-icon">${isCorrect ? '✅' : '❌'}</div>
      <div class="fb-text">${isCorrect ? '정답입니다!' : '틀렸습니다'}</div>
      ${!isCorrect ? `<div class="fb-answer">정답: ${correctAnswer}</div>` : ''}
      <div class="fb-text" style="margin-top:6px;font-size:.82rem;color:var(--text2);">${q.explanation || ''}</div>
    </div>`;

    document.getElementById('quizActions')?.classList.remove('hidden');
    document.querySelector('.submit-btn')?.setAttribute('disabled', 'true');
  },

  next() {
    this.currentIdx++;
    this.hintUsed = false;
    this.render();
  },

  quit() {
    this._stopTimer();
    App.showScreen('stage-select');
    Dashboard.renderStageSelect(this.currentCat);
  },

  showResults() {
    this._stopTimer();
    const total = this.answers.length;
    const correct = this.answers.filter(a => a.correct).length;
    const score = Math.round((correct / total) * 100);
    const stage = this.currentStage;
    const catId = this.currentCat;

    let passed = false;
    if (stage === 1) passed = true;
    else if (stage === 2) passed = score >= 80;
    else passed = score >= 70;

    if (passed && catId !== 'exam') {
      Storage.setStageComplete(catId, 'stage' + stage, score);
    }
    if (catId === 'exam') {
      Storage.addExam(score, total);
    }
    Storage.updateStreak();

    const area = document.getElementById('quizArea');
    area.innerHTML = `
      <div class="results-screen fade-in">
        <div class="results-icon">${passed ? '🎉' : '😤'}</div>
        <div class="results-title">${passed ? '합격!' : '아쉬워요!'}</div>
        <div class="results-score ${passed ? 'pass' : 'fail'}">${score}점</div>
        <div class="results-detail">
          ${correct} / ${total} 문제 정답<br>
          ${stage === 1 ? '' : (passed ? `✅ Stage ${stage} 통과!` : `❌ ${stage === 2 ? '80' : '70'}점 이상 필요합니다`)}
        </div>
        <div class="results-actions">
          <button class="retry-btn" onclick="Quiz.start('${catId}', ${stage})">다시 도전</button>
          ${passed && stage < 5 && catId !== 'exam' ? `<button class="retry-btn" style="background:linear-gradient(135deg,var(--gold),#d4922e)" onclick="Quiz.start('${catId}', ${stage + 1})">다음 단계 →</button>` : ''}
          <button class="review-btn" onclick="Dashboard.showWrongNotes()">📝 오답 노트</button>
          <button class="home-btn" onclick="App.showScreen('dashboard');Dashboard.render()">🏠 홈으로</button>
        </div>
      </div>
    `;

    if (passed) this._confetti();
  },

  // Timer
  _startTimer() {
    this.timeLeft = 30;
    this._updateTimerDisplay();
    this.timer = setInterval(() => {
      this.timeLeft--;
      this._updateTimerDisplay();
      if (this.timeLeft <= 0) {
        this._stopTimer();
        const q = this.questions[this.currentIdx];
        this._handleResult(false, q, Array.isArray(q.answer) ? q.answer[0] : q.answer);
      }
    }, 1000);
  },
  _stopTimer() { clearInterval(this.timer); this.timer = null; },
  _updateTimerDisplay() {
    const el = document.getElementById('timerDisplay');
    if (el) {
      el.textContent = `⏱ ${this.timeLeft}s`;
      el.style.color = this.timeLeft <= 10 ? 'var(--danger)' : 'var(--warn)';
    }
  },

  // Helpers
  _stageLabel() {
    const labels = { 1: '📖 개념 학습', 2: '📝 4지선다', 3: '✏️ 빈칸 채우기 (힌트)', 4: '🔥 실전 연습', 5: '🏆 최종 시험' };
    return labels[this.currentStage] || '';
  },
  _formatQuestion(q) {
    return q.q.replace(/____/g, '<span class="blank">____</span>');
  },
  _shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },
  _esc(str) { return str.replace(/'/g, "\\'"); },
  _confetti() {
    const colors = ['#4A90D9', '#E8A838', '#22c55e', '#ef4444', '#8B5CF6', '#5BC0BE'];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDuration = (2 + Math.random() * 2) + 's';
      el.style.animationDelay = Math.random() * 1 + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }
  }
};
