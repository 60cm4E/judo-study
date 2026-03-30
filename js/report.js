// report.js — 문제 오류 신고
const Report = {
  currentQId: null,
  open(qId) {
    this.currentQId = qId;
    const q = QUESTIONS.find(qq => qq.id === qId);
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'reportModal';
    overlay.innerHTML = `
      <div class="modal" style="position:relative;">
        <button class="modal-close" onclick="Report.close()">✕</button>
        <h3>⚠️ 문제 오류 신고</h3>
        <div style="font-size:.85rem;color:var(--text2);margin-bottom:16px;padding:10px;background:var(--card);border-radius:var(--radius-sm);">
          ${q ? q.q.substring(0, 60) + '...' : ''}
        </div>
        <label>오류 유형</label>
        <select id="reportType">
          <option value="wrong_answer">정답이 틀림</option>
          <option value="wrong_question">문제 내용 오류</option>
          <option value="typo">오타</option>
          <option value="hint_wrong">힌트 오류</option>
          <option value="other">기타</option>
        </select>
        <label>상세 설명</label>
        <textarea id="reportDetail" placeholder="어떤 부분이 잘못되었는지 알려주세요..."></textarea>
        <button class="modal-submit" onclick="Report.submit()">신고 접수</button>
      </div>`;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) Report.close(); });
    document.body.appendChild(overlay);
  },
  close() {
    document.getElementById('reportModal')?.remove();
  },
  submit() {
    const type = document.getElementById('reportType').value;
    const detail = document.getElementById('reportDetail').value;
    if (!detail.trim()) { alert('상세 설명을 입력해주세요.'); return; }
    Storage.addReport(this.currentQId, type, detail);
    this.close();
    // Show toast
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--success);color:#fff;padding:12px 24px;border-radius:20px;font-size:.9rem;font-weight:600;z-index:200;animation:fadeIn .3s;';
    toast.textContent = '✅ 신고가 접수되었습니다. 감사합니다!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }
};
