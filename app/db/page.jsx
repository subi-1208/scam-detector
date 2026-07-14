'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'job-scam-db-user-cases';

const seedCases = [
  {
    id: 'telegram-cambodia',
    title: '텔레그램으로만 연락하라는 캄보디아 상담직 공고',
    rawText: '월 700만 원 보장, 숙소와 항공권 제공, 여권 사진 선제출 요구. 자세한 안내는 텔레그램으로만 진행.',
    country: '캄보디아',
    platform: '텔레그램',
    contact: '@job_fast_global',
    salary: '월 700만 원',
    reportCount: 18,
    riskScore: 94,
    redFlags: ['고수익 보장', '메신저 단독 연락', '여권 사진 요구', '회사 정보 없음'],
    source: '사용자 제보 + 기사 패턴',
    status: 'Confirmed Scam',
  },
  {
    id: 'visa-fee',
    title: '비자 발급비를 개인 계좌로 먼저 요구한 리조트 채용',
    rawText: '면접 없이 합격 안내 후 비자 발급비 35만 원을 오늘까지 개인 계좌로 입금하라고 요구.',
    country: '태국',
    platform: '카카오톡',
    contact: '회사명 미공개',
    salary: '월 420만 원',
    reportCount: 9,
    riskScore: 84,
    redFlags: ['선입금 요구', '개인 계좌 입금', '빠른 출국 압박'],
    source: '사용자 제보',
    status: 'Likely Scam',
  },
  {
    id: 'official-process',
    title: '공식 채용 페이지와 계약서 확인이 가능한 해외 고객지원 공고',
    rawText: '법인 주소, 공고 번호, 회사 메일, 근로계약서 초안, 비자 절차 안내가 모두 제공됨. 선입금 요구 없음.',
    country: '베트남',
    platform: '공식 채용 페이지',
    contact: 'hr@example-company.com',
    salary: '계약서 기재',
    reportCount: 1,
    riskScore: 12,
    redFlags: ['공식 경로 확인', '계약서 확인'],
    source: '공식 채용 페이지',
    status: 'Safe/Official',
  },
];

const rules = [
  ['고수익 보장', 22, /(700|고수익|고액|월\s*[5-9]\d{2}|보장)/i],
  ['메신저 단독 연락', 18, /(텔레그램|오픈채팅|카카오|DM|인스타|telegram|whatsapp)/i],
  ['개인정보 선제출 요구', 26, /(여권|신분증|계좌|주민등록|위치|사진)/i],
  ['선입금 또는 보증금 요구', 28, /(선입금|보증금|비자비|발급비|교육비|입금|수수료)/i],
  ['빠른 출국 압박', 14, /(오늘|마감|바로 출국|즉시|급하게|합격 취소)/i],
  ['회사 정보 부족', 18, /(회사명 미공개|주소 없음|공식.*없|계약서.*나중)/i],
];

const statusClassMap = {
  Unverified: 'unverified',
  'Likely Scam': 'likely',
  'Confirmed Scam': 'confirmed',
  'Safe/Official': 'safe',
};

function analyzeText(text) {
  const matched = rules.filter(([, , pattern]) => pattern.test(text));
  return {
    score: Math.min(100, matched.reduce((sum, [, weight]) => sum + weight, 0)),
    flags: matched.map(([label]) => label),
  };
}

function normalize(text) {
  return String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function matches(item, query) {
  const haystack = normalize([item.title, item.rawText, item.country, item.platform, item.contact, item.salary, item.redFlags.join(' ')].join(' '));
  return normalize(query)
    .split(' ')
    .filter(Boolean)
    .some((token) => haystack.includes(token));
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

export default function DbPage() {
  const [userCases, setUserCases] = useState([]);
  const [query, setQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const localCases = readCases();
    let isMounted = true;
    setUserCases(localCases);

    loadSupabaseCases()
      .then((remoteCases) => {
        if (isMounted && remoteCases.length) {
          setUserCases([...remoteCases, ...localCases]);
        }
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
    if (!activeQuery) return cases;
    return cases.filter((item) => matches(item, activeQuery)).sort((a, b) => b.riskScore - a.riskScore);
  }, [activeQuery, cases]);
  const analysis = useMemo(() => {
    const direct = analyzeText(activeQuery);
    const score = activeQuery ? Math.max(direct.score, ...matchedCases.map((item) => Math.max(0, item.riskScore - 8)), 0) : 0;
    return {
      score,
      flags: [...new Set([...direct.flags, ...matchedCases.flatMap((item) => (activeQuery ? item.redFlags : []))])],
    };
  }, [activeQuery, matchedCases]);

  function handleSearch(nextQuery = query) {
    const trimmed = nextQuery.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setActiveQuery(trimmed);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const rawText = String(data.get('rawText') || '');
    const selectedFlags = data.getAll('flags');
    const risk = analyzeText(`${data.get('title')} ${rawText} ${data.get('salary')} ${data.get('contact')} ${selectedFlags.join(' ')}`);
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
    if (!storedRemotely) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCases));
    }
    form.reset();
    setMessage('익명 제보가 브라우저에 저장되었습니다. 검색 DB에 바로 반영됩니다.');
  }

  return (
    <main className="db-shell">
      <header className="site-topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">DB</span>
          해외취업 사기 검증 DB
        </Link>
        <nav aria-label="DB 메뉴">
          <Link href="/campaign">캠페인</Link>
          <a href="#search">검색</a>
          <a href="#report">익명 제보</a>
        </nav>
      </header>

      <section className="db-hero" id="search">
        <div className="db-hero-inner">
          <div>
            <p className="eyeline">검증 경험 도구</p>
            <h1>해외취업 사기 검증 DB</h1>
            <p>
              문자, 회사명, 계정명, 국가명, 제안 조건을 검색해 비슷한 신고 사례와 위험 신호를 확인하세요.
              이 DB는 캠페인 체험을 실제 확인 행동으로 이어주기 위한 교육용 프로토타입입니다.
            </p>
          </div>
          <form
            className="search-panel"
            onSubmit={(event) => {
              event.preventDefault();
              handleSearch();
            }}
          >
            <label htmlFor="searchInput">의심되는 문구를 입력하세요</label>
            <div className="search-row">
              <input
                id="searchInput"
                type="search"
                placeholder="예: 캄보디아 텔레그램 월 700 여권"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                required
              />
              <button type="submit">검색</button>
            </div>
            <div className="quick-tags">
              {['캄보디아 텔레그램', '비자비 선입금', '여권 사진 제출', '월 700 보장'].map((tag) => (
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
          <span>누적 제보</span>
        </article>
        <article className="stat-card">
          <strong>{cases.filter((item) => item.status === 'Confirmed Scam').length}</strong>
          <span>확인된 사기</span>
        </article>
        <article className="stat-card">
          <strong>{analysis.score}</strong>
          <span>현재 위험도</span>
        </article>
      </section>

      <section className="db-section">
        <div className="section-inner results-layout">
          <div className="section-title">
            <h2>검색 결과</h2>
            <p>
              {activeQuery
                ? `"${activeQuery}"와 관련된 사례 ${matchedCases.length}건입니다.`
                : '검색어를 입력하면 유사 제보와 위험 신호를 보여줍니다.'}
            </p>
          </div>

          <div className="analysis-card">
            <div>
              <p className="eyeline">즉시 분석</p>
              <h3>{activeQuery ? (analysis.score >= 60 ? '주의가 필요한 제안입니다' : '추가 확인이 필요합니다') : '아직 분석 전입니다'}</h3>
            </div>
            <div className="risk-score">
              <strong>{analysis.score}</strong>
              <span>/100</span>
            </div>
            <div className="meter">
              <span style={{ width: `${analysis.score}%` }} />
            </div>
            <ul className="flag-list">
              {(analysis.flags.length ? analysis.flags : ['검색어를 입력하면 고수익 보장, 메신저 유도, 선입금 요구 같은 위험 신호를 찾습니다.']).map(
                (flag) => (
                  <li key={flag}>{flag}</li>
                ),
              )}
            </ul>
          </div>

          <div className="case-list">
            {matchedCases.length ? (
              matchedCases.map((item) => (
                <article className="case-card" key={item.id}>
                  <div className="case-topline">
                    <span className={`status ${statusClassMap[item.status] || 'unverified'}`}>{item.status}</span>
                    <strong>위험도 {item.riskScore}/100</strong>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.rawText}</p>
                  <div className="red-flags">
                    {item.redFlags.map((flag) => (
                      <span key={flag}>{flag}</span>
                    ))}
                  </div>
                  <div className="case-meta">
                    <span>
                      {item.country} · {item.platform}
                    </span>
                    <span>제보 {item.reportCount}건</span>
                  </div>
                  <div className="case-meta">
                    <span>{item.contact}</span>
                    <span>{item.source}</span>
                  </div>
                </article>
              ))
            ) : (
              <article className="case-card">
                <span className="status">No Match</span>
                <h3>아직 유사 사례가 없습니다.</h3>
                <p>받은 메시지를 익명 제보로 남기면 다음 사용자가 비슷한 위험을 더 빨리 알아차릴 수 있습니다.</p>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="report-section" id="report">
        <div className="section-inner">
          <div className="section-title">
            <h2>익명 제보</h2>
            <p>개인 실명, 여권 번호, 주민등록번호, 전화번호는 지우고 제보하세요. 이 프로토타입은 브라우저에만 저장합니다.</p>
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
                {['SMS', '카카오톡', '텔레그램', '인스타그램', '구인 사이트', '기타'].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              계정명 또는 회사명
              <input name="contact" type="text" placeholder="예: @job_fast_global, 회사명 미공개" />
            </label>
            <label>
              제시 급여
              <input name="salary" type="text" placeholder="예: 월 700만 원, 숙소 제공" />
            </label>
          </div>
          <label className="wide-label">
            원문 요약
            <textarea name="rawText" placeholder="받은 문자나 DM 내용을 개인정보 없이 붙여넣으세요." required />
          </label>
          <fieldset>
            <legend>위험 요소 선택</legend>
            {['고수익 보장', '메신저 단독 연락', '회사 정보 없음', '여권/신분증 제출 요구', '선입금 요구', '빠른 출국 압박'].map((flag) => (
              <label key={flag}>
                <input type="checkbox" name="flags" value={flag} /> {flag}
              </label>
            ))}
          </fieldset>
          <button className="submit-button" type="submit">
            익명 제보 등록
          </button>
          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}
        </form>
      </section>

      <footer>이 DB는 교육용 프로토타입입니다. 실제 신고는 경찰, 고용노동부, 대사관 등 공식 기관 안내를 따르세요.</footer>
    </main>
  );
}
