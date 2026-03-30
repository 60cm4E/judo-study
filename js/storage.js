// storage.js — localStorage 기반 데이터 관리 (Firebase 연동 준비)
const Storage = {
  KEY: 'judo_study_data',
  _data: null,
  _defaults() {
    return {
      user: null,
      progress: {},    // { cat1: { stage1: true, stage2: false, ... }, ... }
      scores: {},      // { cat1: { stage2: 85, stage3: 70 }, ... }
      wrongNotes: [],  // [{ qId, wrongCount, lastWrong }]
      examHistory: [], // [{ date, score, total, passed }]
      streak: { count: 0, lastDate: null },
      reports: [],     // [{ qId, type, detail, date }]
      settings: { sound: true }
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      this._data = raw ? { ...this._defaults(), ...JSON.parse(raw) } : this._defaults();
    } catch (e) { this._data = this._defaults(); }
    return this._data;
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this._data)); } catch (e) {}
  },
  get data() { if (!this._data) this.load(); return this._data; },

  // Progress
  getStageComplete(catId, stage) {
    return this.data.progress?.[catId]?.[stage] || false;
  },
  setStageComplete(catId, stage, score) {
    if (!this.data.progress[catId]) this.data.progress[catId] = {};
    this.data.progress[catId][stage] = true;
    if (!this.data.scores[catId]) this.data.scores[catId] = {};
    this.data.scores[catId][stage] = Math.max(score, this.data.scores[catId]?.[stage] || 0);
    this.save();
  },
  getHighestStage(catId) {
    const p = this.data.progress[catId];
    if (!p) return 0;
    let highest = 0;
    for (let i = 1; i <= 5; i++) { if (p['stage' + i]) highest = i; }
    return highest;
  },
  getCatProgress(catId) {
    return this.getHighestStage(catId);
  },
  getOverallProgress() {
    let done = 0, total = CATEGORIES.length * 5;
    CATEGORIES.forEach(c => { done += this.getHighestStage(c.id); });
    return Math.round((done / total) * 100);
  },

  // Wrong notes
  addWrong(qId) {
    let item = this.data.wrongNotes.find(w => w.qId === qId);
    if (item) { item.wrongCount++; item.lastWrong = Date.now(); }
    else { this.data.wrongNotes.push({ qId, wrongCount: 1, lastWrong: Date.now() }); }
    this.save();
  },
  removeWrong(qId) {
    this.data.wrongNotes = this.data.wrongNotes.filter(w => w.qId !== qId);
    this.save();
  },
  getWrongNotes() { return this.data.wrongNotes; },

  // Exam history
  addExam(score, total) {
    const passed = score >= 70;
    this.data.examHistory.push({ date: Date.now(), score, total, passed });
    this.save();
  },

  // Streak
  updateStreak() {
    const today = new Date().toDateString();
    const last = this.data.streak.lastDate;
    if (last === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (last === yesterday) { this.data.streak.count++; }
    else if (last !== today) { this.data.streak.count = 1; }
    this.data.streak.lastDate = today;
    this.save();
  },

  // Reports
  addReport(qId, type, detail) {
    this.data.reports.push({ qId, type, detail, date: Date.now() });
    this.save();
  },

  // User
  setUser(user) { this.data.user = user; this.save(); },
  getUser() { return this.data.user; },
  logout() { this.data.user = null; this.save(); },

  // Reset
  resetAll() { this._data = this._defaults(); this.save(); }
};
