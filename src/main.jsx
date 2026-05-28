import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlertTriangle,
  BadgeCheck,
  BriefcaseBusiness,
  ExternalLink,
  FileSearch,
  Link2,
  Loader2,
  PhoneCall,
  ShieldAlert,
  Siren,
  Users,
} from 'lucide-react';
import './styles.css';

function getRiskLevel(score) {
  if (score >= 85) {
    return {
      label: '매우 위험',
      className: 'critical',
      icon: Siren,
      message: '출국과 연락을 즉시 멈추고, 가족·지인·공식기관에 상황을 공유해야 합니다.',
    };
  }
  if (score >= 55) {
    return {
      label: '위험',
      className: 'danger',
      icon: ShieldAlert,
      message: '정상 채용으로 보기 어려운 신호가 많습니다. 기업 실체 확인 전에는 진행하지 마세요.',
    };
  }
  if (score >= 25) {
    return {
      label: '주의',
      className: 'warning',
      icon: AlertTriangle,
      message: '일부 위험 신호가 있습니다. 공식 경로와 문서로 확인한 뒤 판단하세요.',
    };
  }
  return {
    label: '낮음',
    className: 'low',
    icon: BadgeCheck,
    message: '자동 분석 기준으로는 큰 위험 신호가 적지만, 출국 전 계약과 기업 정보는 반드시 확인하세요.',
  };
}

function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const score = result?.score ?? 0;
  const riskLevel = useMemo(() => getRiskLevel(score), [score]);
  const RiskIcon = riskLevel.icon;

  const analyzeUrl = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('loading');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '분석에 실패했습니다.');
      }
      setResult(data);
      setStatus('done');
    } catch (requestError) {
      setResult(null);
      setError(requestError.message);
      setStatus('error');
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">해외 고수익 취업 사기 URL 분석</p>
          <h1>채용공고 링크를 넣으면 위험 신호를 자동 분석합니다.</h1>
          <p>
            공고 페이지의 제목과 본문에서 고수익 보장, SNS 모집, 여권 제출 요구, 모호한 업무,
            회사 정보 부족 같은 표현을 찾아 위험도를 계산합니다. 입력한 링크는 저장하지 않고
            현재 분석 요청에만 사용합니다.
          </p>
        </div>
        <div className="hero-alert" aria-label="긴급 경고">
          <Siren size={32} />
          <strong>URL 분석은 판단 보조 도구입니다</strong>
          <span>위험도가 낮아도 출국 전에는 기업 실체, 근로계약서, 비자 조건을 반드시 확인하세요.</span>
        </div>
      </section>

      <section className="dashboard" aria-label="채용공고 URL 위험도 분석">
        <div className="panel form-panel">
          <div className="section-title">
            <Link2 />
            <div>
              <p>링크 입력</p>
              <h2>채용공고 웹사이트 주소를 붙여넣으세요</h2>
            </div>
          </div>

          <form className="url-form" onSubmit={analyzeUrl}>
            <label htmlFor="job-url">채용공고 URL</label>
            <div className="url-input-row">
              <input
                id="job-url"
                type="url"
                placeholder="https://example.com/job-posting"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                required
              />
              <button type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? <Loader2 className="spin" size={19} /> : <FileSearch size={19} />}
                분석하기
              </button>
            </div>
            <p className="form-hint">
              일부 사이트는 접속 차단, 로그인, 로봇 차단 때문에 자동 분석이 실패할 수 있습니다.
            </p>
          </form>

          {error && (
            <div className="error-box" role="alert">
              <AlertTriangle size={20} />
              <span>{error}</span>
            </div>
          )}

          <div className="analysis-guide">
            <h3>분석하는 위험 신호</h3>
            <div className="signal-grid">
              <span>고수익·수익 보장</span>
              <span>SNS·메신저 모집</span>
              <span>여권·휴대폰 제출</span>
              <span>회사 정보 부족</span>
              <span>빠른 출국 요구</span>
              <span>보이스피싱·리딩방 관련 업무</span>
            </div>
          </div>

          {result && (
            <article className="source-card">
              <h3>분석한 페이지</h3>
              <p>{result.title || '제목을 찾지 못했습니다'}</p>
              <a href={result.url} target="_blank" rel="noreferrer">
                원문 열기
                <ExternalLink size={16} />
              </a>
            </article>
          )}
        </div>

        <aside className={`panel result-panel ${riskLevel.className}`}>
          <div className="result-head">
            <RiskIcon size={42} />
            <div>
              <p>현재 위험도</p>
              <h2>{result ? riskLevel.label : '분석 대기'}</h2>
            </div>
          </div>

          <div className="score-box">
            <span>{score}</span>
            <small>/ 100점</small>
          </div>
          <div className="meter" aria-label={`위험도 ${score}점`}>
            <div style={{ width: `${score}%` }} />
          </div>
          <p className="result-message">
            {result ? riskLevel.message : '채용공고 링크를 입력하면 위험도와 감지된 표현이 여기에 표시됩니다.'}
          </p>

          <div className="detected">
            <h3>감지된 위험 신호</h3>
            {!result ? (
              <p>아직 분석한 링크가 없습니다.</p>
            ) : result.signals.length === 0 ? (
              <p>자동으로 감지된 고위험 표현은 없습니다. 단, 사이트가 숨긴 정보는 별도로 확인해야 합니다.</p>
            ) : (
              <ul>
                {result.signals.map((signal) => (
                  <li key={signal.id}>
                    <strong>{signal.label}</strong>
                    <span>{signal.evidence}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="action-list">
            <h3>즉시 행동 가이드</h3>
            <ul>
              <li>위험도가 높으면 출국, 송금, 개인정보 제출을 멈추세요.</li>
              <li>회사명, 주소, 사업자 정보, 담당자 실명을 공식 경로로 확인하세요.</li>
              <li>공고 URL과 대화 내용을 가족이나 신뢰할 수 있는 사람에게 공유하세요.</li>
              <li>여권, 휴대폰, 신분증 제출 요구는 거절하고 공식기관에 상담하세요.</li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="info-grid">
        <article>
          <BriefcaseBusiness />
          <h2>공고에서 특히 볼 것</h2>
          <p>급여가 과도하게 높거나, 업무가 “온라인 홍보·상담·투자”처럼 흐릿하면 사기 위험을 먼저 의심하세요.</p>
        </article>
        <article>
          <Users />
          <h2>출국 전 공유할 정보</h2>
          <p>회사명, 현지 주소, 숙소 위치, 항공편, 계약서, 담당자 연락처, 공고 링크를 주변 사람에게 남겨두세요.</p>
        </article>
        <article>
          <PhoneCall />
          <h2>위험하면 연락할 곳</h2>
          <p>긴급 상황에서는 현지 경찰, 대한민국 재외공관, 영사콜센터 +82-2-3210-0404, 국내 경찰 신고 채널을 이용하세요.</p>
        </article>
      </section>

      <section className="official-links">
        <div>
          <p className="eyebrow">공식 확인 링크</p>
          <h2>의심될 때는 공공기관 안내를 먼저 확인하세요</h2>
        </div>
        <a href="https://overseas.mofa.go.kr/ph-cebu-ko/brd/m_27588/view.do?seq=1346302" target="_blank" rel="noreferrer">
          외교부 재외공관 안전공지
          <ExternalLink size={18} />
        </a>
        <a href="https://ecrm.police.go.kr/minwon/crs/quick/process" target="_blank" rel="noreferrer">
          경찰청 사이버범죄 신고시스템
          <ExternalLink size={18} />
        </a>
        <a href="https://www.worldjob.or.kr" target="_blank" rel="noreferrer">
          월드잡플러스
          <ExternalLink size={18} />
        </a>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
