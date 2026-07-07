<<<<<<< ours
<<<<<<< ours
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
=======
=======
>>>>>>> theirs
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
import {
  AlertTriangle,
  BadgeCheck,
  BriefcaseBusiness,
<<<<<<< ours
<<<<<<< ours
  ExternalLink,
  FileSearch,
  Link2,
  Loader2,
=======
=======
>>>>>>> theirs
  ClipboardCopy,
  ExternalLink,
  FileSearch,
  Flag,
  Link2,
  Loader2,
  MessageSquareText,
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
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
<<<<<<< ours
<<<<<<< ours
      message: '출국과 연락을 즉시 멈추고, 가족·지인·공식기관에 상황을 공유해야 합니다.',
=======
      message: '출국, 송금, 개인정보 제출을 즉시 멈추고 가족·지인·공식기관에 공유해야 합니다.',
>>>>>>> theirs
=======
      message: '출국, 송금, 개인정보 제출을 즉시 멈추고 가족·지인·공식기관에 공유해야 합니다.',
>>>>>>> theirs
    };
  }
  if (score >= 55) {
    return {
      label: '위험',
      className: 'danger',
      icon: ShieldAlert,
<<<<<<< ours
<<<<<<< ours
      message: '정상 채용으로 보기 어려운 신호가 많습니다. 기업 실체 확인 전에는 진행하지 마세요.',
=======
      message: '캄보디아 등 해외취업 사기 사건에서 반복된 위험 패턴과 유사합니다. 진행하지 말고 확인하세요.',
>>>>>>> theirs
=======
      message: '캄보디아 등 해외취업 사기 사건에서 반복된 위험 패턴과 유사합니다. 진행하지 말고 확인하세요.',
>>>>>>> theirs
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
<<<<<<< ours
<<<<<<< ours
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
=======
=======
>>>>>>> theirs
  const [activeView, setActiveView] = useState('analyzer');
  const [mode, setMode] = useState('url');
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [copyLabel, setCopyLabel] = useState('요약문 복사');
  const [posts, setPosts] = useState([]);
  const [boardStatus, setBoardStatus] = useState('idle');
  const [boardMessage, setBoardMessage] = useState('');
  const [postForm, setPostForm] = useState({
    title: '',
    url: '',
    content: '',
  });
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

  const score = result?.score ?? 0;
  const riskLevel = useMemo(() => getRiskLevel(score), [score]);
  const RiskIcon = riskLevel.icon;

<<<<<<< ours
<<<<<<< ours
  const analyzeUrl = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('loading');
=======
=======
>>>>>>> theirs
  const loadPosts = async () => {
    const response = await fetch('/api/community');
    const data = await response.json();
    setPosts(data.posts || []);
  };

  useEffect(() => {
    loadPosts().catch(() => setBoardMessage('게시판을 불러오지 못했습니다.'));
  }, []);

  const analyze = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('loading');
    setCopyLabel('요약문 복사');
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
<<<<<<< ours
<<<<<<< ours
        body: JSON.stringify({ url }),
=======
        body: JSON.stringify(mode === 'url' ? { sourceType: 'url', url } : { sourceType: 'pasted-text', text }),
>>>>>>> theirs
=======
        body: JSON.stringify(mode === 'url' ? { sourceType: 'url', url } : { sourceType: 'pasted-text', text }),
>>>>>>> theirs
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

<<<<<<< ours
<<<<<<< ours
=======
=======
>>>>>>> theirs
  const copyReport = async () => {
    if (!result?.report) return;
    await navigator.clipboard.writeText(result.report);
    setCopyLabel('복사됨');
    window.setTimeout(() => setCopyLabel('요약문 복사'), 1400);
  };

  const submitPost = async (event) => {
    event.preventDefault();
    setBoardStatus('loading');
    setBoardMessage('');

    try {
      const response = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postForm),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.reasons?.join(' ') || data.error || '게시글을 등록하지 못했습니다.');
      }
      setPostForm({ title: '', url: '', content: '' });
      setBoardMessage(data.message);
      await loadPosts();
    } catch (postError) {
      setBoardMessage(postError.message);
    } finally {
      setBoardStatus('idle');
    }
  };

  const reportPost = async (id) => {
    const response = await fetch('/api/community/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const data = await response.json();
    setBoardMessage(data.message || data.error || '신고가 접수되었습니다.');
    await loadPosts();
  };

<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
<<<<<<< ours
<<<<<<< ours
          <p className="eyebrow">해외 고수익 취업 사기 URL 분석</p>
          <h1>채용공고 링크를 넣으면 위험 신호를 자동 분석합니다.</h1>
          <p>
            공고 페이지의 제목과 본문에서 고수익 보장, SNS 모집, 여권 제출 요구, 모호한 업무,
            회사 정보 부족 같은 표현을 찾아 위험도를 계산합니다. 입력한 링크는 저장하지 않고
            현재 분석 요청에만 사용합니다.
=======
=======
>>>>>>> theirs
          <p className="eyebrow">캄보디아 등 해외 고수익 취업 사기 예방 도구</p>
          <h1>공고와 대화 내용을 분석해 출국 전 멈출 신호를 찾습니다.</h1>
          <p>
            이 사이트는 최근 캄보디아 등지에서 청년들이 고수익 해외 취업 제안에 속아 여권 압수,
            감금, 보이스피싱·불법 도박·리딩방 업무 강요 피해를 겪은 사건을 바탕으로 만들었습니다.
            분석 결과는 저장하지 않으며, 위험 근거와 신고용 요약을 함께 제공합니다.
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
          </p>
        </div>
        <div className="hero-alert" aria-label="긴급 경고">
          <Siren size={32} />
<<<<<<< ours
<<<<<<< ours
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
=======
=======
>>>>>>> theirs
          <strong>여권·휴대폰 제출 요구는 즉시 중단</strong>
          <span>URL이 막히면 공고 본문이나 카톡·텔레그램 대화 내용을 붙여넣어 분석하세요.</span>
        </div>
      </section>

      <nav className="main-tabs" aria-label="주요 기능">
        <button className={activeView === 'analyzer' ? 'active' : ''} type="button" onClick={() => setActiveView('analyzer')}>
          <FileSearch size={18} />
          위험도 분석
        </button>
        <button className={activeView === 'community' ? 'active' : ''} type="button" onClick={() => setActiveView('community')}>
          <MessageSquareText size={18} />
          의심 공고 게시판
        </button>
      </nav>

      {activeView === 'analyzer' ? (
        <section className="dashboard" aria-label="채용공고 위험도 분석">
          <div className="panel form-panel">
            <div className="section-title">
              {mode === 'url' ? <Link2 /> : <MessageSquareText />}
              <div>
                <p>분석 입력</p>
                <h2>채용공고 URL 또는 공고·대화 내용을 넣으세요</h2>
              </div>
            </div>

            <div className="mode-tabs" role="tablist" aria-label="분석 방식 선택">
              <button className={mode === 'url' ? 'active' : ''} type="button" onClick={() => setMode('url')}>
                <Link2 size={17} />
                링크 분석
              </button>
              <button className={mode === 'pasted-text' ? 'active' : ''} type="button" onClick={() => setMode('pasted-text')}>
                <MessageSquareText size={17} />
                본문·대화 붙여넣기
              </button>
            </div>

            <form className="analysis-form" onSubmit={analyze}>
              {mode === 'url' ? (
                <>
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
                  <p className="form-hint">로그인·접속 차단으로 URL 분석이 실패하면 붙여넣기 분석을 사용하세요.</p>
                </>
              ) : (
                <>
                  <label htmlFor="job-text">공고 본문 또는 대화 내용</label>
                  <textarea
                    id="job-text"
                    placeholder="예: 캄보디아 온라인 상담직, 월 500 보장, 초보 가능, 항공권/숙소 지원, 텔레그램 문의..."
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    required
                  />
                  <button className="wide-button" type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? <Loader2 className="spin" size={19} /> : <FileSearch size={19} />}
                    붙여넣은 내용 분석하기
                  </button>
                </>
              )}
            </form>

            {error && (
              <div className="error-box" role="alert">
                <AlertTriangle size={20} />
                <span>{error}</span>
              </div>
            )}

            <div className="analysis-guide">
              <h3>이번 버전에서 더 정교하게 보는 것</h3>
              <div className="signal-grid">
                <span>단어 하나가 아닌 위험 조합</span>
                <span>URL 실패 시 본문 분석</span>
                <span>분석 신뢰도 표시</span>
                <span>기업 정보 누락 확인</span>
                <span>근거 문장 하이라이트</span>
                <span>신고·상담용 요약문</span>
              </div>
            </div>

            {result && (
              <article className="source-card">
                <h3>분석 대상</h3>
                <p>{result.title || result.url || '붙여넣은 공고/대화 내용'}</p>
                <div className="source-meta">
                  <span>분석 신뢰도: {result.confidence}</span>
                  <span>읽은 글자 수: {result.textLength.toLocaleString()}자</span>
                </div>
                {result.url && (
                  <a href={result.url} target="_blank" rel="noreferrer">
                    원문 열기
                    <ExternalLink size={16} />
                  </a>
                )}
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
              {result ? riskLevel.message : '채용공고 링크나 본문을 입력하면 위험도, 근거, 다음 행동이 표시됩니다.'}
            </p>

            <div className="detected">
              <h3>감지된 위험 신호</h3>
              {!result ? (
                <p>아직 분석한 내용이 없습니다.</p>
              ) : result.signals.length === 0 ? (
                <p>자동 감지된 고위험 표현은 없습니다. 그래도 숨겨진 회사 정보와 계약 조건은 별도로 확인하세요.</p>
              ) : (
                <ul>
                  {result.signals.map((signal) => (
                    <li key={signal.id}>
                      <strong>{signal.label}</strong>
                      <em>{signal.category}</em>
                      <span>{signal.evidence}</span>
                      <small>{signal.advice}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {result?.comboSignals?.length > 0 && (
              <div className="detected combo-box">
                <h3>복합 위험 패턴</h3>
                <ul>
                  {result.comboSignals.map((combo) => (
                    <li key={combo.id}>
                      <strong>{combo.label}</strong>
                      <small>{combo.advice}</small>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result?.missingChecks?.length > 0 && (
              <div className="detected">
                <h3>추가 확인 필요</h3>
                <ul>
                  {result.missingChecks.map((item) => (
                    <li key={item.id}>{item.note}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="action-list">
              <h3>즉시 행동 가이드</h3>
              <ul>
                <li>위험도가 높으면 출국, 송금, 개인정보 제출을 멈추세요.</li>
                <li>회사명, 주소, 사업자 정보, 담당자 실명, 계약서를 공식 경로로 확인하세요.</li>
                <li>공고 URL과 대화 내용을 가족이나 신뢰할 수 있는 사람에게 공유하세요.</li>
                <li>여권, 휴대폰, 신분증 제출 요구는 거절하고 공식기관에 상담하세요.</li>
              </ul>
            </div>

            {result?.report && (
              <button className="copy-button" type="button" onClick={copyReport}>
                <ClipboardCopy size={18} />
                {copyLabel}
              </button>
            )}
          </aside>
        </section>
      ) : (
        <section className="community-section" aria-label="의심 공고 게시판">
          <div className="community-head">
            <div>
              <p className="eyebrow">의심 공고 게시판</p>
              <h2>혼자 판단하기 어려운 링크를 묻고, 위험한 공고를 서로 경고하세요.</h2>
            </div>
            <div className="moderation-card">
              <strong>자동 관리 기준</strong>
              <span>광고·불법 홍보, 개인정보, 과도한 링크, 너무 짧은 글은 자동으로 보류됩니다.</span>
            </div>
          </div>

          <div className="community-grid">
            <form className="panel post-form" onSubmit={submitPost}>
            <label htmlFor="post-title">제목</label>
            <input
              id="post-title"
              type="text"
              placeholder="예: 텔레그램으로만 연락하라는 캄보디아 상담직 공고"
              value={postForm.title}
              onChange={(event) => setPostForm((current) => ({ ...current, title: event.target.value }))}
              required
            />

            <label htmlFor="post-url">공고 링크</label>
            <input
              id="post-url"
              type="url"
              placeholder="https://example.com/job-posting"
              value={postForm.url}
              onChange={(event) => setPostForm((current) => ({ ...current, url: event.target.value }))}
            />

            <label htmlFor="post-content">무엇이 의심스러웠나요?</label>
            <textarea
              id="post-content"
              placeholder="고수익 보장, 빠른 출국 요구, 회사명 비공개, 여권 보관 요구처럼 확인한 내용을 적어주세요. 전화번호 같은 개인정보는 쓰지 마세요."
              value={postForm.content}
              onChange={(event) => setPostForm((current) => ({ ...current, content: event.target.value }))}
              required
            />

            <button className="wide-button" type="submit" disabled={boardStatus === 'loading'}>
              {boardStatus === 'loading' ? <Loader2 className="spin" size={18} /> : <MessageSquareText size={18} />}
              자동 검수 후 등록
            </button>
            {boardMessage && <p className="board-message">{boardMessage}</p>}
          </form>

          <div className="post-list">
            {posts.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-topline">
                  <span className={post.riskScore >= 55 ? 'warning-pill' : 'question-pill'}>
                    {post.riskScore >= 55 ? '주의 필요' : '확인 요청'}
                  </span>
                  <span>위험도 {post.riskScore}점</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                {post.url && (
                  <a href={post.url} target="_blank" rel="noreferrer">
                    공고 링크 열기
                    <ExternalLink size={15} />
                  </a>
                )}
                <div className="post-actions">
                  <small>{new Date(post.createdAt).toLocaleString('ko-KR')}</small>
                  <button type="button" onClick={() => reportPost(post.id)}>
                    <Flag size={15} />
                    신고
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs

      <section className="info-grid">
        <article>
          <BriefcaseBusiness />
<<<<<<< ours
<<<<<<< ours
          <h2>공고에서 특히 볼 것</h2>
          <p>급여가 과도하게 높거나, 업무가 “온라인 홍보·상담·투자”처럼 흐릿하면 사기 위험을 먼저 의심하세요.</p>
=======
          <h2>진짜 채용이면 있어야 할 것</h2>
          <p>회사명, 사업자 정보, 현지 주소, 법인 이메일, 담당자 실명, 비자 절차, 근로계약서가 출국 전에 확인되어야 합니다.</p>
>>>>>>> theirs
=======
          <h2>진짜 채용이면 있어야 할 것</h2>
          <p>회사명, 사업자 정보, 현지 주소, 법인 이메일, 담당자 실명, 비자 절차, 근로계약서가 출국 전에 확인되어야 합니다.</p>
>>>>>>> theirs
        </article>
        <article>
          <Users />
          <h2>출국 전 공유할 정보</h2>
<<<<<<< ours
<<<<<<< ours
          <p>회사명, 현지 주소, 숙소 위치, 항공편, 계약서, 담당자 연락처, 공고 링크를 주변 사람에게 남겨두세요.</p>
=======
          <p>회사명, 현지 주소, 숙소 위치, 항공편, 계약서, 담당자 연락처, 공고 링크를 가족이나 지인에게 남겨두세요.</p>
>>>>>>> theirs
=======
          <p>회사명, 현지 주소, 숙소 위치, 항공편, 계약서, 담당자 연락처, 공고 링크를 가족이나 지인에게 남겨두세요.</p>
>>>>>>> theirs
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
<<<<<<< ours
<<<<<<< ours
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
=======
=======
>>>>>>> theirs
        <a href="https://www.mofa.go.kr/ph-ko/brd/m_27094/view.do?seq=1346302" target="_blank" rel="noreferrer">
          외교부 고수익 취업 유인 사기 주의
          <ExternalLink size={18} />
        </a>
        <a href="https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=18462" target="_blank" rel="noreferrer">
          고용노동부 허위·과장 구인공고 대응
          <ExternalLink size={18} />
        </a>
        <a href="https://ecrm.police.go.kr/minwon/crs/quick/process" target="_blank" rel="noreferrer">
          경찰청 사이버범죄 신고
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
          <ExternalLink size={18} />
        </a>
      </section>
    </main>
  );
}

<<<<<<< ours
<<<<<<< ours
createRoot(document.getElementById('root')).render(<App />);
=======
=======
>>>>>>> theirs
createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Analytics />
    <SpeedInsights />
  </>,
);
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
