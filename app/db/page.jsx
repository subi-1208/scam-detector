'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'job-scam-db-user-cases';

const searchTargets = [
  '전체',
  '메신저 ID/채널',
  '전화번호',
  '채용공고 링크',
  '회사명/계정명',
  '이메일/도메인',
  '계좌/지갑 주소',
];

const seedCases = [
  {
    id: 'telegram-cambodia',
    title: '텔레그램으로만 연락하라는 캄보디아 상담직 공고',
    rawText:
      '캄보디아 온라인 상담직 월 700만 원 보장. 숙소와 항공권 제공. 자세한 내용은 텔레그램으로만 안내하며 여권 사진을 먼저 요구했습니다.',
    country: '캄보디아',
    platform: '텔레그램',
    contact: '@job_fast_global',
    salary: '월 700만 원',
    reportCount: 18,
    riskScore: 94,
    redFlags: ['메신저 단독 연락', '고수익 보장', '여권 사진 요구', '회사 정보 없음'],
    source: '사용자 신고 + 외부 기사 확인',
    status: 'Confirmed Scam',
    createdAt: '2026-06-01T09:30:00+09:00',
    views: 3952,
    identifiers: ['@job_fast_global', 'telegram.me/job_fast_global'],
  },
  {
    id: 'openchat-visa-fee',
    title: '비자 발급비를 개인 계좌로 먼저 요구한 태국 리조트 채용',
    rawText:
      '면접 없이 합격 안내 후 비자 발급비 35만 원을 오늘까지 개인 계좌로 입금해야 항공권을 발권할 수 있다고 안내했습니다.',
    country: '태국',
    platform: '카카오톡 오픈채팅',
    contact: 'open.kakao.com/o/sea-job-visa',
    salary: '월 420만 원',
    reportCount: 9,
    riskScore: 84,
    redFlags: ['선입금 요구', '개인 계좌 입금', '빠른 출국 압박'],
    source: '사용자 신고',
    status: 'Likely Scam',
    createdAt: '2026-05-19T15:50:00+09:00',
    views: 1288,
    identifiers: ['open.kakao.com/o/sea-job-visa', 'sea-job-visa'],
  },
  {
    id: 'phone-similar',
    title: '동남아 고객센터 채용 문자에 반복 사용된 전화번호',
    rawText:
      '070-4198-4780 번호로 월 600만 원 해외 고객센터 채용 문자가 반복 발송되었고, 텔레그램 이동을 요구했습니다.',
    country: '기타',
    platform: 'SMS',
    contact: '070-4198-4780',
    salary: '월 600만 원',
    reportCount: 14,
    riskScore: 88,
    redFlags: ['반복 신고 번호', '메신저 이동 요구', '고수익 보장'],
    source: '사용자 신고',
    status: 'Likely Scam',
    createdAt: '2026-07-08T17:44:00+09:00',
    views: 3952,
    identifiers: ['070-4198-4780', '07041984780'],
  },
  {
    id: 'official-process',
    title: '공식 채용 페이지와 계약서 확인이 가능한 해외 고객지원 공고',
    rawText:
      '법인 주소, 공고 번호, 회사 메일, 근로계약서 초안, 비자 절차 안내가 모두 제공되었고 선입금 요구는 없었습니다.',
    country: '베트남',
    platform: '공식 채용 페이지',
    contact: 'hr@example-company.com',
    salary: '계약서 기재',
    reportCount: 1,
    riskScore: 12,
    redFlags: ['공식 경로 확인', '계약서 확인'],
    source: '공식 채용 페이지',
    status: 'Safe/Official',
    createdAt: '2026-04-25T10:00:00+09:00',
    views: 431,
    identifiers: ['hr@example-company.com', 'example-company.com'],
  },
];

const statusClassMap = {
  Unverified: 'unverified',
  'Likely Scam': 'likely',
  'Confirmed Scam': 'confirmed',
  'Safe/Official': 'safe',
};

const riskRules = [
  ['고수익 보장', 22, /(월\s*[5-9]\d{2}|월\s*700|고수익|고액|보장)/i],
  ['폐쇄형 메신저 유도', 18, /(텔레그램|오픈채팅|카카오|DM|인스타|telegram|whatsapp|line|wechat)/i],
  ['개인정보 제출 요구', 26, /(여권|신분증|주민등록|계좌|얼굴\s*사진|사진\s*제출)/i],
  ['선입금/수수료 요구', 28, /(선입금|보증금|비자비|발급비|교육비|수수료|입금|충전금)/i],
  ['빠른 출국 압박', 14, /(오늘|마감|바로\s*출국|즉시|급하게|합격\s*취소)/i],
  ['회사 정보 부족', 18, /(회사명\s*미공개|주소\s*없음|공식\s*홈페이지\s*없음|계약서\s*추후)/i],
];

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/[^\p{L}\p{N}@._:/-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function compact(text) {
  return normalize(text).replace(/[\s-]/g, '');
}

function analyzeInput(value) {
  const matched = riskRules.filter(([, , pattern]) => pattern.test(value));
  return {
    score: Math.min(100, matched.reduce((sum, [, weight]) => sum + weight, 0)),
    flags: matched.map(([label]) => label),
  };
}

function getSearchText(item) {
  return [
    item.title,
    item.rawText,
    item.country,
    item.platform,
    item.contact,
    item.salary,
    item.source,
    item.status,
    ...(item.identifiers || []),
    ...(item.redFlags || []),
  ].join(' ');
}

function matchesCase(item, query) {
  const text = normalize(getSearchText(item));
  const tightText = compact(getSearchText(item));
  const tokens = normalize(query).split(' ').filter(Boolean);
  const tightQuery = compact(query);

  return tokens.some((token) => text.includes(token)) || (tightQuery.length >= 4 && tightText.includes(tightQuery));
}

function getMatchedField(item, query) {
  const tightQuery = compact(query);
  if ((item.identifiers || []).some((value) => compact(value).includes(tightQuery))) return '식별자 일치';
  if (compact(item.contact).includes(tightQuery)) return '연락처 일치';
  if (compact(item.title).includes(tightQuery)) return '공고 제목 일치';
  if (compact(item.rawText).includes(tightQuery)) return '공고 내용 일치';
  return '유사 키워드 일치';
}

function readCases() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

async function loadSupabaseCases() {
  const response = await fetch('/api/db/cases', { cache: 'no-store' });
  if (!response.ok) return [];
  const data = await response.json();
  return Array.isArray(data.cases) ? data.cases : [];
}

async function saveSupabaseCase(entry) {
  const response = await fetch('/api/db/cases', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });

  if (!response.ok) return null;

  const data = await response.json();
  return data.case || null;
}

function formatDate(value) {
  if (!value) return '등록일 미상';
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

export default function DbPage() {
  const [userCases, setUserCases] = useState([]);
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState(searchTargets[0]);
  const [activeQuery, setActiveQuery] = useState('');
  const [message, setMessage] = useState('');
  const [openCaseId, setOpenCaseId] = useState(null);

  useEffect(() => {
    const localCases = readCases();
    let isMounted = true;
    setUserCases(localCases);

    loadSupabaseCases()
      .then((remoteCases) => {
        if (isMounted && remoteCases.length) setUserCases([...remoteCases, ...localCases]);
      })
      .catch(() => {
        if (isMounted) setUserCases(localCases);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const cases = useMemo(() => [...userCases, ...seedCases], [userCases]);
  const matchedCases = useMemo(() => {
    if (!activeQuery) return [];
    return cases
      .filter((item) => matchesCase(item, activeQuery))
      .sort((a, b) => b.riskScore - a.riskScore || b.reportCount - a.reportCount);
  }, [activeQuery, cases]);

  const inputAnalysis = useMemo(() => analyzeInput(activeQuery), [activeQuery]);
  const topRisk = matchedCases.length ? Math.max(...matchedCases.map((item) => item.riskScore)) : inputAnalysis.score;
  const inputRiskTitle =
    inputAnalysis.score >= 70
      ? '주의가 필요한 제안입니다'
      : inputAnalysis.score >= 35
        ? '추가 확인이 필요한 제안입니다'
        : '자동 감지된 위험 표현은 적습니다';
  const resultState = activeQuery
    ? matchedCases.length
      ? 'DB에 등록된 유사 사례가 있습니다.'
      : '아직 DB에 같은 식별자가 등록되어 있지 않습니다.'
    : '메신저 ID, 전화번호, 공고 링크를 검색해보세요.';

  function handleSearch(nextQuery = query) {
    const trimmed = nextQuery.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setActiveQuery(trimmed);
    setOpenCaseId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const rawText = String(data.get('rawText') || '');
    const selectedFlags = data.getAll('flags');
    const risk = analyzeInput(`${data.get('title')} ${rawText} ${data.get('salary')} ${data.get('contact')} ${selectedFlags.join(' ')}`);
    let entry = {
      id: `user-${Date.now()}`,
      title: String(data.get('title') || '').trim(),
      rawText: rawText.trim(),
      country: String(data.get('country') || '기타'),
      platform: String(data.get('platform') || '기타'),
      contact: String(data.get('contact') || '').trim() || '미공개',
      salary: String(data.get('salary') || '').trim() || '미기재',
      reportCount: 1,
      riskScore: risk.score,
      redFlags: [...new Set([...selectedFlags, ...risk.flags])],
      source: '익명 제보',
      status: risk.score >= 55 ? 'Likely Scam' : 'Unverified',
      createdAt: new Date().toISOString(),
      views: 0,
      identifiers: [String(data.get('contact') || '').trim()].filter(Boolean),
    };
    let storedRemotely = false;

    try {
      const remoteEntry = await saveSupabaseCase(entry);
      if (remoteEntry) {
        entry = remoteEntry;
        storedRemotely = true;
      }
    } catch {
      storedRemotely = false;
    }

    const nextCases = [entry, ...userCases];
    setUserCases(nextCases);
    if (!storedRemotely) localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCases));
    form.reset();
    setMessage('익명 제보가 DB에 등록되었습니다. 같은 식별자를 검색하면 결과에 반영됩니다.');
  }

  return (
    <main className="db-shell db-lookup">
      <header className="site-topbar">
        <Link className="brand" href="/">
          <span className="brand-home-icon" aria-hidden="true">
            <span />
          </span>
          <span className="sr-only">홈으로 이동</span>
          청년 해외취업 사기예방 DB
        </Link>
        <nav aria-label="DB 메뉴">
          <a href="#search">DB 검색</a>
          <a href="#results">검색 결과</a>
          <a href="#report">신고 등록</a>
          <Link className="nav-campaign-button" href="/campaign">
            캠페인 보기
          </Link>
        </nav>
      </header>

      <section className="db-hero" id="search">
        <div className="db-hero-inner">
          <div>
            <p className="eyeline">사용자 신고 기반 조회 DB</p>
            <h1>메신저 ID, 전화번호, 공고 링크를 검색하세요</h1>
            <p>
              이곳은 문장이 수상한지 감으로 판단하는 분석기가 아니라, 이미 신고된 해외취업 제안과 같은 식별자가 있는지
              확인하는 검색 DB입니다. 텔레그램 ID, 카카오 오픈채팅 링크, 전화번호, 채용공고 URL, 회사명이나 계정명을 입력하면
              등록된 사례와 위험도를 보여줍니다.
            </p>
          </div>

          <form
            className="search-panel database-search"
            onSubmit={(event) => {
              event.preventDefault();
              handleSearch();
            }}
          >
            <label htmlFor="targetInput">검색 대상</label>
            <select id="targetInput" value={target} onChange={(event) => setTarget(event.target.value)}>
              {searchTargets.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <label htmlFor="searchInput">식별자 또는 공고 링크</label>
            <div className="search-row">
              <input
                id="searchInput"
                type="search"
                placeholder="예: @job_fast_global, 070-4198-4780, open.kakao.com/o/..., 채용공고 URL"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                required
              />
              <button type="submit">DB 검색</button>
            </div>
            <div className="quick-tags">
              {['@job_fast_global', '070-4198-4780', 'open.kakao.com/o/sea-job-visa', 'hr@example-company.com'].map((tag) => (
                <button key={tag} type="button" onClick={() => handleSearch(tag)}>
                  {tag}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      <section className="counter-strip" aria-label="공개 지표">
        <article className="stat-card">
          <strong>{cases.length}</strong>
          <span>등록 사례</span>
        </article>
        <article className="stat-card">
          <strong>{cases.reduce((sum, item) => sum + item.reportCount, 0)}</strong>
          <span>누적 신고</span>
        </article>
        <article className="stat-card">
          <strong>{cases.filter((item) => item.status === 'Confirmed Scam').length}</strong>
          <span>확인된 사기</span>
        </article>
        <article className="stat-card">
          <strong>{activeQuery ? matchedCases.length : 0}</strong>
          <span>검색 일치</span>
        </article>
      </section>

      <section className="db-section" id="results">
        <div className="section-inner results-layout">
          <div className="section-title">
            <h2>검색 결과</h2>
            <p>
              {activeQuery
                ? `"${activeQuery}" 조회 결과입니다. 결과는 신고 DB와 식별자 유사도를 기준으로 표시됩니다.`
                : '검색 전에는 최근 등록 사례만 참고용으로 보여주지 않습니다. 먼저 식별자나 링크를 검색하세요.'}
            </p>
          </div>

          <div className="analysis-card db-result-summary">
            <div>
              <p className="eyeline">{target}</p>
              <h3>{resultState}</h3>
              <p>
                {matchedCases.length
                  ? '등록된 글을 열어 신고 수, 작성일, 근거, 원문 요약을 확인하세요.'
                  : 'DB 미등록은 안전하다는 뜻이 아닙니다. 회사 공식 사이트, 계약서, 비자 절차, 선입금 요구 여부를 추가 확인하세요.'}
              </p>
            </div>
            <div className="risk-score">
              <strong>{topRisk}</strong>
              <span>/100</span>
            </div>
            <div className="meter">
              <span style={{ width: `${topRisk}%` }} />
            </div>
            <ul className="flag-list">
              {(matchedCases.length
                ? [...new Set(matchedCases.flatMap((item) => item.redFlags || []))]
                : inputAnalysis.flags.length
                  ? inputAnalysis.flags
                  : ['등록 사례가 없으면 신고 등록 또는 공식 기관 확인을 권장합니다.']
              ).map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </div>

          {activeQuery && (
            <div className="analysis-card input-risk-card">
              <div>
                <p className="eyeline">입력 내용 위험도 분석</p>
                <h3>{inputRiskTitle}</h3>
                <p>
                  DB 미등록이어도 입력한 공고문/문자 자체의 위험 표현을 분석합니다. 고수익 보장, 메신저 유도,
                  여권/신분증 요구, 선입금/수수료, 빠른 출국 압박, 회사 정보 부족 표현을 기준으로 참고 점수를 계산합니다.
                </p>
              </div>
              <div className="risk-score">
                <strong>{inputAnalysis.score}</strong>
                <span>/100</span>
              </div>
              <div className="meter">
                <span style={{ width: `${inputAnalysis.score}%` }} />
              </div>
              <div className="detected-risk-list">
                <strong>감지된 위험 표현</strong>
                <ul className="flag-list">
                  {(inputAnalysis.flags.length
                    ? inputAnalysis.flags
                    : ['위험 표현이 자동 감지되지 않았습니다. DB 미등록이나 낮은 점수는 안전 판정이 아닙니다.']
                  ).map((flag) => (
                    <li key={flag}>{flag}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="case-list">
            {matchedCases.length ? (
              matchedCases.map((item) => (
                <article className="case-card" key={item.id}>
                  <button
                    className="case-summary-button"
                    type="button"
                    onClick={() => setOpenCaseId(openCaseId === item.id ? null : item.id)}
                  >
                    <span className={`status ${statusClassMap[item.status] || 'unverified'}`}>{item.status}</span>
                    <span>{getMatchedField(item, activeQuery)}</span>
                    <strong>위험도 {item.riskScore}/100</strong>
                  </button>
                  <h3>{item.title}</h3>
                  <div className="case-meta">
                    <span>{item.country} · {item.platform}</span>
                    <span>신고 {item.reportCount}건 · 조회 {Number(item.views || 0).toLocaleString('ko-KR')}회</span>
                  </div>
                  <div className="red-flags">
                    {(item.redFlags || []).map((flag) => (
                      <span key={flag}>{flag}</span>
                    ))}
                  </div>
                  {openCaseId === item.id && (
                    <div className="case-detail">
                      <dl className="detail-grid">
                        <div>
                          <dt>등록 식별자</dt>
                          <dd>{item.contact}</dd>
                        </div>
                        <div>
                          <dt>작성일</dt>
                          <dd>{formatDate(item.createdAt)}</dd>
                        </div>
                        <div>
                          <dt>출처</dt>
                          <dd>{item.source}</dd>
                        </div>
                        <div>
                          <dt>제시 급여</dt>
                          <dd>{item.salary}</dd>
                        </div>
                      </dl>
                      <p>{item.rawText}</p>
                      <div className="similar-cases">
                        <strong>최근 유사 식별자</strong>
                        {(item.identifiers || [item.contact]).map((value) => (
                          <button key={value} type="button" onClick={() => handleSearch(value)}>
                            {value}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))
            ) : (
              activeQuery && (
                <article className="case-card no-match-card">
                  <span className="status unverified">No Match</span>
                  <h3>아직 같은 식별자가 등록되어 있지 않습니다.</h3>
                  <p>
                    이 결과는 “안전” 판정이 아닙니다. 받은 공고 링크나 메신저 ID를 익명으로 등록하면 다음 사용자가 같은 제안을
                    검색했을 때 바로 확인할 수 있습니다.
                  </p>
                  <a className="submit-button inline-action" href="#report">
                    이 사례 신고 등록하기
                  </a>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section className="report-section" id="report">
        <div className="section-inner">
          <div className="section-title">
            <h2>신고 등록</h2>
            <p>
              검색되지 않는 메신저 ID, 전화번호, 공고 링크를 익명으로 등록하세요. 개인정보는 지우고, 다른 사용자가 검색할 수
              있는 식별자와 핵심 내용만 남기는 방식입니다.
            </p>
          </div>
        </div>
        <form className="report-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              제목
              <input name="title" type="text" placeholder="예: 텔레그램으로만 연락하라는 해외 상담직 공고" required />
            </label>
            <label>
              국가
              <select name="country">
                {['캄보디아', '태국', '베트남', '라오스', '미얀마', '기타'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              플랫폼
              <select name="platform">
                {['텔레그램', '카카오톡 오픈채팅', 'SMS', '인스타그램 DM', '구인 사이트', '공식 채용 페이지', '기타'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              검색될 식별자
              <input name="contact" type="text" placeholder="예: @job_fast_global, 전화번호, 공고 링크" required />
            </label>
            <label>
              제시 급여
              <input name="salary" type="text" placeholder="예: 월 700만 원, 숙소 제공" />
            </label>
          </div>
          <label className="wide-label">
            공고/메시지 요약
            <textarea name="rawText" placeholder="받은 문자, DM, 공고 내용을 개인정보 없이 붙여넣으세요." required />
          </label>
          <fieldset className="risk-options">
            <legend>위험 요소 선택</legend>
            {['고수익 보장', '메신저 단독 연락', '회사 정보 없음', '여권/신분증 제출 요구', '선입금 요구', '빠른 출국 압박'].map((flag) => (
              <label key={flag}>
                <input type="checkbox" name="flags" value={flag} /> {flag}
              </label>
            ))}
          </fieldset>
          <button className="submit-button" type="submit">
            익명으로 DB에 등록하기
          </button>
          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}
        </form>
      </section>

      <footer>
        이 DB는 신고 기반 예방용 검색 서비스입니다. 실제 피해나 긴급 상황은 경찰, 고용노동부, 외교부, 대사관 등 공식 기관에
        신고하세요.
      </footer>
    </main>
  );
}
