const STORAGE_KEY = 'jobScamDbCases';
const METRIC_KEY = 'jobScamDbMetrics';
const CASE_REPORTS_KEY = 'jobScamDbCaseReports';

const seedCases = [
  {
    id: 'seed-cambodia-telegram',
    title: '텔레그램으로만 연락하라는 캄보디아 상담직 공고',
    rawText:
      '캄보디아 온라인 상담직 월 700만원 보장. 초보 가능, 숙소와 항공권 제공. 자세한 내용은 텔레그램으로만 안내합니다. 여권 사진 먼저 보내주세요.',
    country: '캄보디아',
    platform: '텔레그램',
    contact: '@job_fast_global',
    salary: '월 700만원',
    reportCount: 18,
    riskScore: 94,
    redFlags: ['고수익 보장', '텔레그램 유도', '여권/신분증 제출 요구', '회사 정보 없음'],
    source: '사용자 신고 + 기사 패턴',
    createdAt: '2026-06-01',
    status: 'Confirmed Scam',
  },
  {
    id: 'seed-visa-fee',
    title: '비자 발급비와 보증금을 먼저 요구한 해외 알바',
    rawText:
      '태국 리조트 채용. 면접 없이 바로 합격이며 비자 발급비 35만원을 오늘까지 입금해야 항공권을 발권할 수 있습니다.',
    country: '태국',
    platform: '카카오톡',
    contact: '회사명 미공개',
    salary: '월 420만원',
    reportCount: 9,
    riskScore: 82,
    redFlags: ['선입금/보증금 요구', '빠른 출국 압박', '회사 정보 없음'],
    source: '사용자 신고',
    createdAt: '2026-05-19',
    status: 'Likely Scam',
  },
  {
    id: 'seed-task-scam',
    title: '리뷰 작성 업무 후 충전금을 요구하는 재택 해외업무',
    rawText:
      '해외 쇼핑몰 리뷰를 누르면 매일 20만원 이상 수익. 처음에는 소액 정산 후 더 큰 업무를 위해 충전금이 필요하다고 안내합니다.',
    country: '기타',
    platform: '인스타그램',
    contact: 'DM 계정',
    salary: '일 20만원 이상',
    reportCount: 12,
    riskScore: 78,
    redFlags: ['고수익 보장', '선입금/보증금 요구', '메신저 유도'],
    source: '사용자 신고',
    createdAt: '2026-05-02',
    status: 'Likely Scam',
  },
  {
    id: 'seed-official',
    title: '공식 해외취업 사이트와 회사 채용페이지가 확인되는 공고',
    rawText:
      '공식 채용페이지, 사업자 정보, 회사 주소, 담당자 회사 이메일, 근로계약서 초안, 비자 절차가 모두 제공된 해외취업 공고입니다.',
    country: '기타',
    platform: '공식 채용페이지',
    contact: '회사 도메인 이메일',
    salary: '계약서 기재',
    reportCount: 1,
    riskScore: 12,
    redFlags: ['공식 경로 확인', '계약서 확인'],
    source: '공식 채용페이지',
    createdAt: '2026-04-25',
    status: 'Safe/Official',
  },
];

const riskRules = [
  { id: 'high-income', label: '월 500만원 이상 고수익 강조', weight: 22, pattern: /(월\s*[5-9]\d{2}|월\s*천|고수익|고액|일\s*20만|수익\s*보장)/i },
  { id: 'messenger', label: '텔레그램/카톡/DM 등 외부 메신저 유도', weight: 18, pattern: /(텔레그램|카카오톡|오픈채팅|인스타|DM|왓츠앱|whatsapp|telegram)/i },
  { id: 'passport', label: '여권/신분증/개인정보 제출 요구', weight: 28, pattern: /(여권|신분증|주민등록증|민증|개인정보|통장|계좌|사진\s*보내)/i },
  { id: 'deposit', label: '보증금/비자비/교육비 등 선입금 요구', weight: 26, pattern: /(보증금|선입금|입금|비자비|발급비|교육비|수수료|충전금)/i },
  { id: 'fast', label: '오늘/이번 주 출국 등 시간 압박', weight: 14, pattern: /(오늘까지|바로\s*출국|이번\s*주|즉시|빨리|마감|합격\s*취소)/i },
  { id: 'hidden-company', label: '회사명/주소/계약서 정보 부족', weight: 18, pattern: /(회사명\s*미공개|주소\s*미공개|추후\s*안내|계약서\s*나중|홈페이지\s*없|면접\s*없)/i },
  { id: 'danger-region', label: '최근 해외취업사기 주의 지역 언급', weight: 12, pattern: /(캄보디아|미얀마|라오스|태국|필리핀|동남아)/i },
  { id: 'task-scam', label: '리뷰/좋아요/간단 업무 후 충전금 요구 패턴', weight: 18, pattern: /(리뷰|좋아요|구매대행|쇼핑몰|간단\s*업무|충전|레벨\s*업|정산)/i },
];

const statusClassMap = {
  Unverified: 'unverified',
  'Likely Scam': 'likely',
  'Confirmed Scam': 'confirmed',
  'Safe/Official': 'safe',
};

const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const caseList = document.querySelector('#caseList');
const resultSummary = document.querySelector('#resultSummary');
const analysisTitle = document.querySelector('#analysisTitle');
const riskScore = document.querySelector('#riskScore');
const riskMeter = document.querySelector('#riskMeter');
const flagList = document.querySelector('#flagList');
const reportForm = document.querySelector('#reportForm');
const formMessage = document.querySelector('#formMessage');
const lastUpdated = document.querySelector('#lastUpdated');

function getDefaultMetrics() {
  return {
    searches: 0,
    reportsSubmitted: 0,
    lastUpdated: new Date().toISOString(),
  };
}

function getCaseReportExtras() {
  return JSON.parse(localStorage.getItem(CASE_REPORTS_KEY) || '{}');
}

function saveCaseReportExtras(extras) {
  localStorage.setItem(CASE_REPORTS_KEY, JSON.stringify(extras));
}

function getCases() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const extras = getCaseReportExtras();
  const seededWithReports = seedCases.map((item) => ({
    ...item,
    reportCount: item.reportCount + (extras[item.id] || 0),
  }));
  return [...stored, ...seededWithReports];
}

function saveUserCase(entry) {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  stored.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

function getMetrics() {
  return {
    ...getDefaultMetrics(),
    ...JSON.parse(localStorage.getItem(METRIC_KEY) || '{}'),
  };
}

function saveMetrics(metrics) {
  localStorage.setItem(METRIC_KEY, JSON.stringify({ ...metrics, lastUpdated: new Date().toISOString() }));
}

function normalize(text) {
  return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function analyzeText(text) {
  const matched = riskRules.filter((rule) => rule.pattern.test(text));
  const score = Math.min(100, matched.reduce((sum, rule) => sum + rule.weight, 0));
  return { score, flags: matched.map((rule) => rule.label) };
}

function getVerificationStatus(source, reportCount, score) {
  if (/공식|월드잡|회사/.test(source) && score < 30) return 'Safe/Official';
  if (/기사|외교부|경찰|대사관/.test(source)) return 'Confirmed Scam';
  if (reportCount >= 3 || score >= 55) return 'Likely Scam';
  return 'Unverified';
}

function renderMetrics() {
  const cases = getCases();
  const metrics = getMetrics();
  document.querySelector('#totalSearches').textContent = metrics.searches.toLocaleString('ko-KR');
  document.querySelector('#totalCases').textContent = cases.length.toLocaleString('ko-KR');
  document.querySelector('#totalReports').textContent = cases.reduce((sum, item) => sum + item.reportCount, 0).toLocaleString('ko-KR');
  document.querySelector('#confirmedCases').textContent = cases
    .filter((item) => item.status === 'Confirmed Scam')
    .length.toLocaleString('ko-KR');
  if (lastUpdated) {
    lastUpdated.textContent = `최근 업데이트 ${new Date(metrics.lastUpdated).toLocaleString('ko-KR')}`;
  }
}

function renderAnalysis(query, matchedCases) {
  const direct = analyzeText(query);
  const boostedScore = Math.min(
    100,
    Math.max(direct.score, ...matchedCases.map((item) => Math.max(0, item.riskScore - 8)), 0),
  );

  riskScore.textContent = boostedScore;
  riskMeter.style.width = `${boostedScore}%`;

  if (!query) {
    analysisTitle.textContent = '아직 분석 전입니다';
    flagList.innerHTML = '<li>검색어를 입력하면 고수익, 메신저 유도, 여권 제출, 선입금 등 위험 요소를 탐지합니다.</li>';
    return;
  }

  analysisTitle.textContent =
    boostedScore >= 80 ? 'Scam 위험도 높음' : boostedScore >= 50 ? '주의가 필요한 제안' : '추가 확인이 필요한 제안';

  const flags = [...new Set([...direct.flags, ...matchedCases.flatMap((item) => item.redFlags)])];
  flagList.innerHTML = flags.length
    ? flags.map((flag) => `<li>${flag}</li>`).join('')
    : '<li>자동 탐지된 위험 신호는 적지만, 회사 정보와 계약 조건을 공식 경로로 확인하세요.</li>';
}

function caseMatches(item, query) {
  const haystack = normalize([item.title, item.rawText, item.country, item.platform, item.contact, item.salary, item.redFlags.join(' ')].join(' '));
  return normalize(query)
    .split(' ')
    .filter(Boolean)
    .some((token) => haystack.includes(token));
}

function renderCases(cases, query = '') {
  if (!cases.length) {
    caseList.innerHTML = `
      <article class="case-card">
        <span class="status unverified">No Match</span>
        <h3>아직 등록된 유사 사례가 없습니다</h3>
        <p>받은 제안이 의심된다면 아래 신고 폼에 익명으로 공유해 주세요. 첫 신고도 다음 사람에게는 중요한 경고가 됩니다.</p>
      </article>
    `;
    return;
  }

  caseList.innerHTML = cases
    .map(
      (item) => `
        <article class="case-card">
          <div class="case-topline">
            <span class="status ${statusClassMap[item.status] || 'unverified'}">${item.status}</span>
            <strong>위험도 ${item.riskScore}/100</strong>
          </div>
          <h3>${item.title}</h3>
          <p>${item.rawText}</p>
          <div class="red-flags">
            ${item.redFlags.map((flag) => `<span>${flag}</span>`).join('')}
          </div>
          <div class="case-meta">
            <span>${item.country} · ${item.platform}</span>
            <span>신고 ${item.reportCount}건</span>
          </div>
          <div class="case-meta">
            <span>${item.contact || '연락처 미공개'}</span>
            <span>${item.source}</span>
          </div>
          <div class="case-actions">
            <button type="button" data-copy="${item.id}">요약 복사</button>
            <button type="button" data-report="${item.id}">나도 봤어요</button>
          </div>
        </article>
      `,
    )
    .join('');

  resultSummary.textContent = query
    ? `"${query}" 검색 결과 ${cases.length}건입니다. 결과는 법적 판정이 아니라 신고 기반 위험 신호입니다.`
    : '최근 등록된 사례입니다.';
}

function search(query) {
  const metrics = getMetrics();
  metrics.searches += 1;
  saveMetrics(metrics);

  const cases = getCases();
  const matched = cases.filter((item) => caseMatches(item, query)).sort((a, b) => b.riskScore - a.riskScore);
  renderMetrics();
  renderAnalysis(query, matched);
  renderCases(matched, query);
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  search(searchInput.value);
});

document.querySelectorAll('[data-query]').forEach((button) => {
  button.addEventListener('click', () => {
    searchInput.value = button.dataset.query;
    search(button.dataset.query);
  });
});

caseList.addEventListener('click', async (event) => {
  const copyButton = event.target.closest('[data-copy]');
  const reportButton = event.target.closest('[data-report]');
  if (!copyButton && !reportButton) return;

  const cases = getCases();
  const id = copyButton?.dataset.copy || reportButton?.dataset.report;
  const item = cases.find((caseItem) => caseItem.id === id);
  if (!item) return;

  if (copyButton) {
    const text = `[해외취업 검증 DB]\n${item.title}\n상태: ${item.status}\n위험도: ${item.riskScore}/100\n주요 위험 신호: ${item.redFlags.join(', ')}`;
    await navigator.clipboard.writeText(text);
    copyButton.textContent = '복사됨';
    window.setTimeout(() => {
      copyButton.textContent = '요약 복사';
    }, 1200);
  }

  if (reportButton) {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const storedItem = stored.find((caseItem) => caseItem.id === id);
    if (storedItem) {
      storedItem.reportCount += 1;
      storedItem.status = getVerificationStatus(storedItem.source, storedItem.reportCount, storedItem.riskScore);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } else {
      const extras = getCaseReportExtras();
      extras[id] = (extras[id] || 0) + 1;
      saveCaseReportExtras(extras);
    }
    const metrics = getMetrics();
    metrics.reportsSubmitted += 1;
    saveMetrics(metrics);
    reportButton.textContent = '반영됨';
    renderMetrics();
    renderCases(getCases());
  }
});

reportForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(reportForm);
  const selectedFlags = data.getAll('flags');
  const rawText = data.get('rawText');
  const analysis = analyzeText(`${data.get('title')} ${rawText} ${data.get('salary')} ${data.get('contact')} ${selectedFlags.join(' ')}`);
  const redFlags = [...new Set([...selectedFlags, ...analysis.flags])];
  const source = data.get('source');
  const entry = {
    id: `user-${Date.now()}`,
    title: data.get('title').trim(),
    rawText: rawText.trim().slice(0, 520),
    country: data.get('country'),
    platform: data.get('platform'),
    contact: data.get('contact').trim() || '미공개',
    salary: data.get('salary').trim() || '미기재',
    reportCount: 1,
    riskScore: analysis.score,
    redFlags: redFlags.length ? redFlags : ['추가 검증 필요'],
    source,
    createdAt: new Date().toISOString().slice(0, 10),
    status: getVerificationStatus(source, 1, analysis.score),
  };

  saveUserCase(entry);
  const metrics = getMetrics();
  metrics.reportsSubmitted += 1;
  saveMetrics(metrics);
  reportForm.reset();
  formMessage.textContent = '신고가 익명으로 저장되었습니다. 검색 DB에 즉시 반영됩니다.';
  renderMetrics();
  renderCases(getCases());
});

renderMetrics();
renderAnalysis('', []);
renderCases(getCases());
