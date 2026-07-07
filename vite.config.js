import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const riskRules = [
  {
    id: 'high-income',
<<<<<<< ours
<<<<<<< ours
    label: '고수익 보장 표현',
    weight: 22,
    patterns: [/고수익|고액|고소득|수익\s*보장|월급\s*보장|월\s*[4-9]\d{2,}\s*만?\s*원|월\s*[1-9]\d{3,}\s*만?\s*원/i],
=======
=======
>>>>>>> theirs
    label: '비정상적 고수익 보장',
    category: '돈으로 유인',
    weight: 22,
    advice: '급여 산정 방식, 근로시간, 세금, 계약 조건을 문서로 확인하기 전에는 출국하거나 개인정보를 보내지 마세요.',
    patterns: [
      /고수익|고액|고소득|수익\s*보장|월급\s*보장|당일\s*수익|즉시\s*정산/i,
      /월\s*[4-9]\d{2,}\s*만?\s*원|월\s*[1-9]\d{3,}\s*만?\s*원|하루\s*[3-9]\d\s*만?\s*원/i,
    ],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'sns-messenger',
    label: 'SNS·메신저 중심 모집',
<<<<<<< ours
<<<<<<< ours
    weight: 14,
    patterns: [/텔레그램|카카오톡|오픈채팅|인스타그램|페이스북|디엠|DM|메신저/i],
=======
=======
>>>>>>> theirs
    category: '모집 경로',
    weight: 14,
    advice: '공식 채용 사이트, 기업 홈페이지, 법인 이메일에서 같은 공고가 확인되는지 비교하세요.',
    patterns: [/텔레그램|카카오톡|오픈채팅|인스타그램|페이스북|디엠|DM|메신저|라인\s*아이디|위챗/i],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'no-experience',
    label: '무경험·무자격 고액 일자리',
<<<<<<< ours
<<<<<<< ours
    weight: 14,
    patterns: [/초보\s*가능|무경험|경력\s*무관|학력\s*무관|외국어\s*불필요|누구나\s*가능/i],
=======
=======
>>>>>>> theirs
    category: '자격 조건',
    weight: 14,
    advice: '정상적인 해외 취업은 직무 요건, 비자 요건, 언어 능력, 계약 조건이 구체적으로 제시됩니다.',
    patterns: [/초보\s*가능|무경험|경력\s*무관|학력\s*무관|외국어\s*불필요|누구나\s*가능|간단\s*업무/i],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'fast-departure',
    label: '빠른 출국·비용 지원 유도',
<<<<<<< ours
<<<<<<< ours
    weight: 18,
    patterns: [/즉시\s*출국|빠른\s*출국|항공권\s*지원|숙소\s*제공|숙식\s*제공|비자\s*지원|체류비\s*지원/i],
=======
=======
>>>>>>> theirs
    category: '출국 압박',
    weight: 18,
    advice: '출국을 재촉하면 멈추고 가족, 학교, 고용센터, 재외공관 안내를 먼저 확인하세요.',
    patterns: [
      /즉시\s*출국|빠른\s*출국|이번\s*주\s*출국/i,
      /항공권.{0,10}지원|숙소.{0,10}(지원|제공)|숙식.{0,10}제공|비자.{0,10}지원|체류비.{0,10}지원/i,
    ],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'passport-phone',
    label: '여권·신분증·휴대폰 제출 요구',
<<<<<<< ours
<<<<<<< ours
    weight: 30,
    patterns: [/여권\s*(보관|제출|맡)|신분증\s*(보관|제출|맡)|휴대폰\s*(보관|제출|맡)|핸드폰\s*(보관|제출|맡)/i],
=======
=======
>>>>>>> theirs
    category: '통제 위험',
    weight: 32,
    advice: '여권, 휴대폰, 신분증을 맡기라는 요구는 즉시 거절하고 주변 사람과 공식기관에 공유하세요.',
    patterns: [
      /여권.{0,14}(보관|제출|맡|관리)|신분증.{0,14}(보관|제출|맡|관리)/i,
      /휴대폰.{0,14}(보관|제출|맡|관리)|핸드폰.{0,14}(보관|제출|맡|관리)/i,
    ],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'vague-work',
    label: '업무 내용이 모호하거나 범죄 조직과 유사',
<<<<<<< ours
<<<<<<< ours
    weight: 18,
    patterns: [/온라인\s*홍보|고객\s*상담|투자\s*상담|리딩방|코인|가상자산|카지노|도박|보이스피싱|TM|환전/i],
=======
=======
>>>>>>> theirs
    category: '업무 내용',
    weight: 20,
    advice: '온라인 상담, 투자 안내, 리딩방, 환전, 게임·카지노 운영은 범죄 조직 동원 사례와 겹칠 수 있습니다.',
    patterns: [/온라인\s*홍보|고객\s*상담|투자\s*상담|리딩방|코인|가상자산|카지노|도박|보이스피싱|TM|환전|로맨스\s*스캠|채팅\s*상담/i],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'hidden-company',
    label: '회사·계약 정보 부족',
<<<<<<< ours
<<<<<<< ours
    weight: 16,
    patterns: [/회사명\s*(비공개|추후|면접\s*후)|비밀\s*유지|계약서\s*없|사업자\s*정보\s*없|주소\s*비공개/i],
=======
=======
>>>>>>> theirs
    category: '기업 실체',
    weight: 18,
    advice: '회사명, 현지 주소, 사업자 등록, 담당자 실명, 근로계약서를 출국 전에 확인하세요.',
    patterns: [/회사명\s*(비공개|추후|면접\s*후)|비밀\s*유지|계약서\s*(없|추후)|사업자\s*정보\s*없|주소\s*비공개|상세\s*주소\s*추후/i],
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  },
  {
    id: 'danger-region',
    label: '최근 취업사기 주의 지역 언급',
<<<<<<< ours
<<<<<<< ours
    weight: 14,
    patterns: [/캄보디아|라오스|미얀마|태국|베트남|필리핀|동남아|프놈펜|포이펫|바벳/i],
  },
];

function cleanHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
=======
=======
>>>>>>> theirs
    category: '지역 위험',
    weight: 15,
    advice: '외교부 해외안전여행과 재외공관 안전공지에서 여행경보와 취업사기 공지를 확인하세요.',
    patterns: [/캄보디아|라오스|미얀마|태국|베트남|필리핀|동남아|프놈펜|포이펫|바벳|시아누크빌/i],
    contextPatterns: [/취업|채용|일자리|구인|모집|알바|출국|비자|숙소|항공권|고수익|고액|월급|해외\s*근무|근무/i],
  },
  {
    id: 'isolation',
    label: '외부와의 연락 차단 가능성',
    category: '고립 위험',
    weight: 22,
    advice: '가족에게 말하지 말라거나 단체 이동을 요구하면 출국을 멈추고 일정을 공유하세요.',
    patterns: [/비밀로|가족에게\s*말하지|지인에게\s*말하지|외출\s*제한|숙소\s*대기|단체\s*이동|휴대폰\s*사용\s*제한/i],
  },
  {
    id: 'money-or-account',
    label: '송금·계좌·선입금 요구',
    category: '금전 피해',
    weight: 18,
    advice: '보증금, 수수료, 계좌 제공, 환전 업무를 요구하면 사기·범죄 연루 가능성을 의심하세요.',
    patterns: [/보증금|선입금|수수료|계좌\s*(제공|대여|사용)|통장\s*(제공|대여)|환전\s*업무|가상계좌/i],
  },
];

const comboRules = [
  {
    id: 'cambodia-crime-pattern',
    label: '캄보디아 등 해외취업 사기 사건과 유사한 조합',
    weight: 18,
    includes: ['high-income', 'danger-region', 'vague-work'],
    advice: '고수익 해외 일자리와 모호한 온라인 업무가 결합된 경우, 출국 전 공식기관 상담을 강하게 권합니다.',
  },
  {
    id: 'control-pattern',
    label: '현지 도착 후 통제·감금으로 이어질 수 있는 조합',
    weight: 20,
    includes: ['fast-departure', 'passport-phone'],
    advice: '여권·휴대폰 제출과 빠른 출국 요구가 함께 나오면 즉시 중단하세요.',
  },
  {
    id: 'sns-fast-money-pattern',
    label: 'SNS 고수익 유인형 모집 조합',
    weight: 12,
    includes: ['sns-messenger', 'high-income', 'no-experience'],
    advice: 'SNS에서 시작된 고수익·무경험 해외 일자리는 정상 채용 경로인지 별도 확인이 필요합니다.',
  },
];

const communityPosts = [
  {
    id: 'seed-1',
    type: 'warning',
    title: '텔레그램으로만 연락하라는 캄보디아 상담직 공고',
    url: '',
    content: '월 500만원 보장, 초보 가능, 숙소 지원이라고 되어 있었고 회사명과 주소가 없었습니다. 비슷한 조건이면 출국 전에 꼭 멈추세요.',
    status: 'approved',
    riskScore: 86,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    reports: 0,
  },
  {
    id: 'seed-2',
    type: 'question',
    title: '해외 온라인 홍보직인데 계약서를 출국 후 준다고 합니다',
    url: '',
    content: '공고에는 숙식 제공과 항공권 지원이 있고, 계약서는 현지 도착 후 작성한다고 합니다. 공식 회사 메일은 아직 못 받았습니다.',
    status: 'approved',
    riskScore: 58,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    reports: 0,
  },
];

const blockedWords = [
  '바카라',
  '카지노홍보',
  '성인',
  '도박사이트',
  '마약',
  '대출광고',
  '리딩방홍보',
  '무료체험단',
  'http://bit.ly',
  'tinyurl.com',
];

function moderatePost(post) {
  const joined = normalizeText(`${post.title} ${post.url} ${post.content}`);
  const linkCount = (joined.match(/https?:\/\//gi) || []).length;
  const reasons = [];

  if (joined.length < 30) reasons.push('내용이 너무 짧아 다른 사람이 판단하기 어렵습니다.');
  if (post.title.length < 6) reasons.push('제목을 조금 더 구체적으로 작성해야 합니다.');
  if (linkCount > 2) reasons.push('외부 링크가 너무 많습니다.');
  if (blockedWords.some((word) => joined.toLowerCase().includes(word.toLowerCase()))) {
    reasons.push('광고·불법 홍보로 의심되는 표현이 포함되어 있습니다.');
  }
  if (/\b\d{2,3}-\d{3,4}-\d{4}\b|\b010[-\s]?\d{4}[-\s]?\d{4}\b/.test(joined)) {
    reasons.push('전화번호 등 개인정보가 포함되어 있습니다.');
  }
  if (/(.)\1{9,}/.test(joined)) reasons.push('반복 문자가 많아 스팸으로 보일 수 있습니다.');

  const analysis = analyzeText({
    title: post.title,
    url: post.url,
    text: joined,
    sourceType: 'pasted-text',
  });

  return {
    approved: reasons.length === 0,
    reasons,
    riskScore: analysis.score,
  };
}

function decodeEntities(text) {
  return text
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
<<<<<<< ours
<<<<<<< ours
    .replace(/&#39;/gi, "'")
=======
=======
>>>>>>> theirs
    .replace(/&#39;/gi, "'");
}

function cleanHtml(html) {
  return decodeEntities(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeText(text) {
  return decodeEntities(String(text || ''))
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  const ogTitle = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return cleanHtml(ogTitle?.[1] || title?.[1] || '');
}

function getEvidence(text, pattern) {
  const match = text.match(pattern);
  if (!match?.index && match?.index !== 0) return '';
<<<<<<< ours
<<<<<<< ours
  const start = Math.max(0, match.index - 38);
  const end = Math.min(text.length, match.index + match[0].length + 38);
  return text.slice(start, end).trim();
}

function analyzePage(url, html) {
  const title = extractTitle(html);
  const text = cleanHtml(`${title} ${html}`).slice(0, 120000);
=======
=======
>>>>>>> theirs
  const start = Math.max(0, match.index - 46);
  const end = Math.min(text.length, match.index + match[0].length + 58);
  return text.slice(start, end).trim();
}

function hasNearbyContext(text, pattern, contextPatterns, windowSize = 80) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const globalPattern = new RegExp(pattern.source, flags);
  let match;

  while ((match = globalPattern.exec(text)) !== null) {
    const start = Math.max(0, match.index - windowSize);
    const end = Math.min(text.length, match.index + match[0].length + windowSize);
    const nearbyText = text.slice(start, end);

    if (contextPatterns.some((contextPattern) => contextPattern.test(nearbyText))) {
      return true;
    }

    if (match[0].length === 0) {
      globalPattern.lastIndex += 1;
    }
  }

  return false;
}

function getConfidence(textLength, sourceType, fetchStatus, signalCount) {
  if (fetchStatus !== 'ok') return '낮음';
  if (textLength >= 1400 && signalCount >= 2) return '높음';
  if (textLength >= 700 || sourceType === 'pasted-text') return '중간';
  return '낮음';
}

function findMissingChecks(text) {
  const checks = [
    { id: 'company-name', label: '회사명 또는 법인명', pattern: /회사명|법인명|주식회사|\(주\)|inc\.|ltd\.|corp\./i },
    { id: 'address', label: '현지 주소', pattern: /주소|address|street|road|city|province|구\s|동\s/i },
    { id: 'contract', label: '근로계약서 조건', pattern: /근로계약서|계약서|근무시간|휴가|해지|임금|급여일/i },
    { id: 'visa', label: '비자·취업허가 조건', pattern: /비자|visa|work permit|취업허가|노동허가/i },
  ];

  return checks
    .filter((check) => !check.pattern.test(text))
    .map((check) => ({
      id: check.id,
      label: check.label,
      note: `${check.label} 정보가 본문에서 뚜렷하게 확인되지 않습니다.`,
    }));
}

function makeReport({ title, url, sourceType, score, signals, comboSignals, missingChecks, confidence }) {
  const lines = [
    '[해외 고수익 취업 사기 의심 분석 요약]',
    `분석 대상: ${title || url || '붙여넣은 공고/대화 내용'}`,
    `입력 방식: ${sourceType === 'url' ? '채용공고 URL' : '본문/대화 붙여넣기'}`,
    `위험 점수: ${score}/100`,
    `분석 신뢰도: ${confidence}`,
    '',
    '감지된 위험 신호:',
    ...(signals.length ? signals.map((signal) => `- ${signal.label}: ${signal.evidence || signal.advice}`) : ['- 자동 감지된 고위험 표현 없음']),
    '',
    '복합 위험 패턴:',
    ...(comboSignals.length ? comboSignals.map((combo) => `- ${combo.label}: ${combo.advice}`) : ['- 뚜렷한 복합 패턴 없음']),
    '',
    '추가 확인 필요:',
    ...(missingChecks.length ? missingChecks.map((item) => `- ${item.note}`) : ['- 주요 확인 항목이 일부 확인됨']),
    '',
    '권장 행동: 출국·송금·개인정보 제출 전 가족/지인에게 공유하고, 외교부 재외공관 또는 경찰 신고 채널에 상담하세요.',
  ];

  return lines.join('\n');
}

function analyzeText({ title = '', url = '', text, sourceType, fetchStatus = 'ok' }) {
  const normalized = normalizeText(`${title} ${text}`).slice(0, 160000);
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  const signals = [];
  let score = 0;

  for (const rule of riskRules) {
<<<<<<< ours
<<<<<<< ours
    const matchedPattern = rule.patterns.find((pattern) => pattern.test(text));
=======
=======
>>>>>>> theirs
    const matchedPattern = rule.patterns.find((pattern) => {
      if (!pattern.test(normalized)) return false;
      if (!rule.contextPatterns) return true;
      return hasNearbyContext(normalized, pattern, rule.contextPatterns);
    });
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
    if (matchedPattern) {
      score += rule.weight;
      signals.push({
        id: rule.id,
        label: rule.label,
<<<<<<< ours
<<<<<<< ours
        weight: rule.weight,
        evidence: getEvidence(text, matchedPattern),
=======
=======
>>>>>>> theirs
        category: rule.category,
        weight: rule.weight,
        advice: rule.advice,
        evidence: getEvidence(normalized, matchedPattern),
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
      });
    }
  }

<<<<<<< ours
<<<<<<< ours
  const urlText = decodeURIComponent(url).replace(/[^\w가-힣]+/g, ' ');
  if (/telegram|kakao|openchat|sns|해외알바|고수익|동남아/i.test(urlText) && !signals.some((item) => item.id === 'sns-messenger')) {
    score += 8;
    signals.push({
      id: 'suspicious-url',
      label: 'URL에 의심 키워드 포함',
      weight: 8,
      evidence: url,
    });
  }

  return {
    url,
    title,
    score: Math.min(100, score),
    signals,
    analyzedAt: new Date().toISOString(),
  };
=======
=======
>>>>>>> theirs
  const signalIds = new Set(signals.map((signal) => signal.id));
  const comboSignals = [];
  for (const combo of comboRules) {
    if (combo.includes.every((id) => signalIds.has(id))) {
      score += combo.weight;
      comboSignals.push(combo);
    }
  }

  if (url) {
    const urlText = decodeURIComponent(url).replace(/[^\w가-힣]+/g, ' ');
    if (/telegram|kakao|openchat|sns|해외알바|고수익|동남아|cambodia/i.test(urlText) && !signalIds.has('sns-messenger')) {
      score += 8;
      signals.push({
        id: 'suspicious-url',
        label: 'URL에 의심 키워드 포함',
        category: 'URL',
        weight: 8,
        advice: '링크 자체에 고수익, 메신저, 해외 알바 관련 표현이 있으면 출처를 더 엄격히 확인하세요.',
        evidence: url,
      });
    }
  }

  const missingChecks = findMissingChecks(normalized);
  const confidence = getConfidence(normalized.length, sourceType, fetchStatus, signals.length);
  const finalScore = Math.min(100, score);

  const result = {
    url,
    title,
    sourceType,
    score: finalScore,
    confidence,
    textLength: normalized.length,
    signals,
    comboSignals,
    missingChecks,
    analyzedAt: new Date().toISOString(),
  };

  return {
    ...result,
    report: makeReport(result),
  };
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readRequestBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'job-posting-risk-api',
      configureServer(server) {
        server.middlewares.use('/api/analyze', async (req, res, next) => {
          if (req.method !== 'POST') {
            next();
            return;
          }

          try {
            const body = JSON.parse(await readRequestBody(req));
<<<<<<< ours
<<<<<<< ours
=======
=======
>>>>>>> theirs
            const sourceType = body.sourceType === 'pasted-text' ? 'pasted-text' : 'url';

            if (sourceType === 'pasted-text') {
              const pastedText = normalizeText(body.text);
              if (pastedText.length < 30) {
                sendJson(res, 400, { error: '분석할 공고 본문이나 대화 내용을 30자 이상 붙여넣어 주세요.' });
                return;
              }
              sendJson(
                res,
                200,
                analyzeText({
                  title: '붙여넣은 공고/대화 내용',
                  text: pastedText,
                  sourceType,
                }),
              );
              return;
            }

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
            const target = new URL(body.url);
            if (!['http:', 'https:'].includes(target.protocol)) {
              sendJson(res, 400, { error: 'http 또는 https로 시작하는 채용공고 링크를 입력하세요.' });
              return;
            }

            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 9000);
            const response = await fetch(target, {
              signal: controller.signal,
              headers: {
                'User-Agent': 'Mozilla/5.0 JobRiskChecker/1.0',
                Accept: 'text/html,application/xhtml+xml',
              },
            });
            clearTimeout(timeout);

            const contentType = response.headers.get('content-type') || '';
            if (!response.ok) {
<<<<<<< ours
<<<<<<< ours
              sendJson(res, 502, { error: `해당 사이트가 ${response.status} 응답을 반환했습니다.` });
              return;
            }
            if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
              sendJson(res, 415, { error: 'HTML 채용공고 페이지가 아니어서 내용을 분석할 수 없습니다.' });
=======
=======
>>>>>>> theirs
              sendJson(res, 502, { error: `해당 사이트가 ${response.status} 응답을 반환했습니다. 본문 붙여넣기 분석을 이용해 보세요.` });
              return;
            }
            if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
              sendJson(res, 415, { error: 'HTML 채용공고 페이지가 아닙니다. 공고 내용을 복사해 붙여넣기 분석을 이용하세요.' });
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
              return;
            }

            const html = await response.text();
<<<<<<< ours
<<<<<<< ours
            sendJson(res, 200, analyzePage(target.toString(), html));
          } catch (error) {
            const message =
              error.name === 'AbortError'
                ? '사이트 응답 시간이 너무 깁니다. 잠시 후 다시 시도하세요.'
                : '링크를 불러오지 못했습니다. 로그인, 접속 차단, 잘못된 URL일 수 있습니다.';
            sendJson(res, 400, { error: message });
          }
        });
=======
=======
>>>>>>> theirs
            const title = extractTitle(html);
            const text = cleanHtml(html);
            sendJson(
              res,
              200,
              analyzeText({
                title,
                url: target.toString(),
                text,
                sourceType,
              }),
            );
          } catch (error) {
            const message =
              error.name === 'AbortError'
                ? '사이트 응답 시간이 너무 깁니다. 공고 내용을 복사해 붙여넣기 분석을 이용해 보세요.'
                : '링크를 불러오지 못했습니다. 로그인, 접속 차단, 잘못된 URL일 수 있습니다. 본문 붙여넣기 분석을 이용해 보세요.';
            sendJson(res, 400, { error: message });
          }
        });

        server.middlewares.use('/api/community', async (req, res, next) => {
          if (req.method === 'GET') {
            const visiblePosts = communityPosts
              .filter((post) => post.status === 'approved' && post.reports < 3)
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            sendJson(res, 200, { posts: visiblePosts });
            return;
          }

          if (req.method === 'POST') {
            try {
              const body = JSON.parse(await readRequestBody(req));
              const post = {
                id: `post-${Date.now()}`,
                title: normalizeText(body.title).slice(0, 90),
                url: normalizeText(body.url).slice(0, 300),
                content: normalizeText(body.content).slice(0, 1200),
                createdAt: new Date().toISOString(),
                reports: 0,
              };

              if (post.url) {
                try {
                  const target = new URL(post.url);
                  if (!['http:', 'https:'].includes(target.protocol)) throw new Error('invalid protocol');
                  post.url = target.toString();
                } catch {
                  sendJson(res, 400, { error: 'URL은 비워두거나 http/https 링크로 입력하세요.' });
                  return;
                }
              }

              const moderation = moderatePost(post);
              post.type = moderation.riskScore >= 55 ? 'warning' : 'question';
              post.status = moderation.approved ? 'approved' : 'rejected';
              post.riskScore = moderation.riskScore;
              post.moderationReasons = moderation.reasons;

              if (post.status === 'approved') {
                communityPosts.unshift(post);
                sendJson(res, 201, { post, message: '자동 검수를 통과해 게시되었습니다.' });
                return;
              }

              sendJson(res, 422, {
                error: '자동 검수에서 보류되었습니다.',
                reasons: moderation.reasons,
              });
            } catch {
              sendJson(res, 400, { error: '게시글 내용을 읽지 못했습니다.' });
            }
            return;
          }

          next();
        });

        server.middlewares.use('/api/community/report', async (req, res, next) => {
          if (req.method !== 'POST') {
            next();
            return;
          }

          try {
            const body = JSON.parse(await readRequestBody(req));
            const post = communityPosts.find((item) => item.id === body.id);
            if (!post) {
              sendJson(res, 404, { error: '게시글을 찾지 못했습니다.' });
              return;
            }
            post.reports += 1;
            if (post.reports >= 3) post.status = 'hidden';
            sendJson(res, 200, {
              message: post.status === 'hidden' ? '신고가 누적되어 게시글이 숨김 처리되었습니다.' : '신고가 접수되었습니다.',
            });
          } catch {
            sendJson(res, 400, { error: '신고를 처리하지 못했습니다.' });
          }
        });
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
      },
    },
  ],
});
