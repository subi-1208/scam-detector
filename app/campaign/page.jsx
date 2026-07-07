'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';

const questions = [
  {
    sender: '글로벌 채용 담당자',
    tag: '텔레그램 유도',
    avatar: 'G',
    answer: 'scam',
    messages: [
      ['them', '캄보디아 고객상담 직원을 급하게 모집합니다. 초보 가능, 숙소와 항공권 제공, 월 700만 원 보장입니다.'],
      ['them', '자세한 내용은 텔레그램으로만 안내합니다. 여권 사진을 먼저 보내주세요.'],
      ['me', '회사명과 공식 채용 공고 링크를 볼 수 있을까요?'],
      ['them', '지금 마감 직전이라 먼저 신분 확인부터 해야 합니다.'],
    ],
    reason:
      '고수익 보장, 메신저 단독 연락, 여권 사진 선제출 요구가 함께 나오면 위험합니다. 공식 회사 정보와 계약 조건을 확인하기 전에는 개인정보를 보내면 안 됩니다.',
  },
  {
    sender: '비자 대행 팀',
    tag: '선입금 요구',
    avatar: 'V',
    answer: 'scam',
    messages: [
      ['them', '태국 리조트 채용 합격입니다. 비자 발급비 35만 원을 오늘까지 입금하면 항공권을 바로 발권합니다.'],
      ['them', '회사 계좌가 아니라 담당자 개인 계좌로 보내주세요. 처리 속도가 더 빠릅니다.'],
      ['me', '근로계약서와 비자 절차 안내서를 먼저 받을 수 있나요?'],
    ],
    reason:
      '비자비, 보증금, 교육비를 개인 계좌로 먼저 보내라는 요구는 대표적인 위험 신호입니다. 정상 채용은 계약서와 공식 절차가 먼저 제공됩니다.',
  },
  {
    sender: '공식 채용 메일',
    tag: '확인 가능한 절차',
    avatar: 'H',
    answer: 'safe',
    messages: [
      ['them', '회사 공식 메일로 채용 공고 번호, 법인 주소, 담당자 연락처를 전달드립니다.'],
      ['them', '면접 후 근로계약서 초안을 검토하고, 비자 절차는 공식 안내 문서로 진행합니다.'],
      ['them', '계약 전 보증금이나 개인 계좌 입금은 요구하지 않습니다.'],
    ],
    reason:
      '공식 메일, 회사 정보, 계약서, 비자 절차가 확인되고 선입금을 요구하지 않는다면 상대적으로 안전한 절차입니다. 그래도 회사와 공고 번호는 별도로 검색해 확인해야 합니다.',
  },
  {
    sender: '긴급 출국 상담',
    tag: '가족 연락 차단',
    avatar: '!',
    answer: 'scam',
    messages: [
      ['them', '오늘 결정하면 바로 출국 가능합니다. 항공권과 비자는 대사관 쪽에서 처리합니다.'],
      ['them', '가족에게 말하면 걱정만 커집니다. 조용히 준비하는 게 좋습니다.'],
      ['them', '출국 전 안전을 위해 여권과 휴대폰 위치 공유는 회사에서 관리합니다.'],
    ],
    reason:
      '급한 결정, 가족과의 상의 차단, 여권이나 휴대폰 통제는 매우 위험합니다. 출국 전에는 반드시 가족, 학교, 공공기관과 정보를 공유해야 합니다.',
  },
];

const guideCards = [
  ['01', '고수익 보장', '월 수백만 원을 보장하면서 업무 설명이 흐릿하면 먼저 의심해야 합니다.'],
  ['02', '메신저 단독 연락', '텔레그램, DM, 오픈채팅으로만 진행하자고 하면 공식 경로를 따로 확인하세요.'],
  ['03', '개인정보 선제출', '여권, 신분증, 계좌, 위치 공유를 계약 전에 요구하면 멈추고 확인해야 합니다.'],
  ['04', '선입금 요구', '비자비, 보증금, 교육비를 개인 계좌로 보내라는 말은 강한 위험 신호입니다.'],
  ['05', '급한 출국 압박', '오늘 결정, 지금 입금, 가족에게 말하지 말라는 표현은 판단을 흐리게 합니다.'],
  ['06', '공식 정보 부재', '법인명, 주소, 공고 링크, 담당자 회사 메일이 없으면 진행하지 마세요.'],
];

export default function CampaignPage() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const touchStart = useRef({ x: 0, y: 0 });
  const current = questions[index];
  const selected = answers[index];
  const score = useMemo(
    () => answers.reduce((total, answer, answerIndex) => total + (answer === questions[answerIndex]?.answer ? 1 : 0), 0),
    [answers],
  );
  const finished = started && answers.length === questions.length && index >= questions.length;

  function choose(answer) {
    const next = [...answers];
    next[index] = answer;
    setAnswers(next);
  }

  function nextQuestion() {
    if (index === questions.length - 1) {
      setIndex(questions.length);
      return;
    }
    setIndex(index + 1);
  }

  function previousQuestion() {
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  function restart() {
    setStarted(true);
    setIndex(0);
    setAnswers([]);
  }

  function beginCampaign() {
    setStarted(true);
    window.requestAnimationFrame(() => {
      document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function handleTouchStart(event) {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const touch = event.changedTouches[0];
    completeSwipe(touch.clientX, touch.clientY);
  }

  function handlePointerStart(event) {
    touchStart.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerEnd(event) {
    completeSwipe(event.clientX, event.clientY);
  }

  function completeSwipe(clientX, clientY) {
    const deltaX = clientX - touchStart.current.x;
    const deltaY = clientY - touchStart.current.y;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    if (deltaX > 0) {
      previousQuestion();
      return;
    }
    if (selected) {
      nextQuestion();
    }
  }

  return (
    <main className={`campaign-shell mobile-campaign-active ${started ? 'campaign-started' : ''}`}>
      <header className="site-topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">!</span>
          청년 해외취업 사기방지
        </Link>
        <nav aria-label="캠페인 메뉴">
          <a href="#quiz">문제 풀기</a>
          <a href="#guide">주의 신호</a>
          <Link href="/db">DB</Link>
        </nav>
      </header>

      <section className="campaign-hero">
        <div>
          <p className="eyeline">문자 사기 판별 캠페인</p>
          <h1>이 문자, 믿어도 될까?</h1>
          <p>
            해외취업 사기는 대부분 문자, DM, 오픈채팅에서 시작됩니다. 실제로 있을 법한 제안들을 보고
            사기인지 정상 채용인지 직접 골라보세요.
          </p>
          <div className="button-row">
            <button className="primary-button" type="button" onClick={beginCampaign}>
              START
            </button>
            <a className="ghost-button" href="#guide">
              위험 신호 먼저 보기
            </a>
          </div>
        </div>
      </section>

      <section className="quiz-section" id="quiz">
        <div className="section-inner">
          <div className="section-title">
            <h2>대화 내용을 보고 선택하세요.</h2>
            <p>각 문제마다 메시지 속 위험 신호를 판단합니다. 선택하면 바로 해설을 확인할 수 있습니다.</p>
          </div>

          {!started ? (
            <div className="result-card">
              <span className="score-number">START</span>
              <h3>총 {questions.length}개의 상황을 풀어봅니다.</h3>
              <p>정답보다 중요한 것은 어떤 말이 위험 신호인지 기억하는 것입니다.</p>
              <button className="primary-button" type="button" onClick={beginCampaign}>
                문제 시작
              </button>
            </div>
          ) : finished ? (
            <div className="result-card">
              <span className="score-number">
                {score}/{questions.length}
              </span>
              <h3>{score >= 3 ? '위험 신호를 꽤 잘 찾아냈어요.' : '몇 가지 위험 신호를 더 익혀야 해요.'}</h3>
              <p>
                실제 상황에서는 사기범이 정상 채용처럼 보이도록 문장을 섞습니다. 고수익, 선입금,
                개인정보 요구, 급한 출국 압박이 보이면 반드시 멈추고 확인하세요.
              </p>
              <div className="result-cta">
                <h3>이제 실제 사기 방지를 한번 경험해보세요</h3>
                <p>
                  의심되는 문자, 회사명, 계정명, 국가명을 DB에서 검색해보고 비슷한 제보가 있는지 확인할 수 있습니다.
                </p>
                <div className="button-row">
                  <Link className="primary-button" href="/db">
                    사기 검증 DB로 이동
                  </Link>
                  <button className="ghost-button" type="button" onClick={restart}>
                    다시 풀기
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="quiz-layout"
              onPointerDown={handlePointerStart}
              onPointerUp={handlePointerEnd}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="phone-frame">
                <div className="phone-screen">
                  <div className="phone-status">
                    <span>9:41</span>
                    <span>안전 확인 중</span>
                  </div>
                  <div className="message-header">
                    <span className="avatar">{current.avatar}</span>
                    <strong>{current.sender}</strong>
                    <span>{current.tag}</span>
                  </div>
                  <div className="message-list">
                    {current.messages.map(([from, text], messageIndex) => (
                      <div className={`bubble ${from === 'me' ? 'me' : ''}`} key={`${current.sender}-${messageIndex}`}>
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="quiz-panel">
                <div className="round-line">
                  <span>
                    문제 {index + 1} / {questions.length}
                  </span>
                  <div className="progress">
                    <span style={{ width: `${(index / questions.length) * 100}%` }} />
                  </div>
                </div>
                <div className="question-copy">
                  <h3>이 제안은 안전할까요?</h3>
                  <p>대화 속 표현을 보고 가장 가까운 판단을 선택하세요.</p>
                  <p className="swipe-hint">모바일에서는 오른쪽으로 밀면 이전 문제, 왼쪽으로 밀면 다음 문제로 이동합니다.</p>
                </div>
                <div className="choice-row">
                  <button
                    className={`choice-button ${selected === 'scam' ? 'selected' : ''}`}
                    type="button"
                    onClick={() => choose('scam')}
                  >
                    사기 위험이 높다
                  </button>
                  <button
                    className={`choice-button ${selected === 'safe' ? 'selected' : ''}`}
                    type="button"
                    onClick={() => choose('safe')}
                  >
                    정상 채용에 가깝다
                  </button>
                </div>
                {selected && (
                  <div className={`feedback ${selected === current.answer ? 'correct' : 'wrong'}`}>
                    <h4>{selected === current.answer ? '정답입니다' : '아쉽지만 다시 확인해볼 부분이 있어요'}</h4>
                    <p>{current.reason}</p>
                  </div>
                )}
                {selected && (
                  <button className="small-button" type="button" onClick={nextQuestion}>
                    {index === questions.length - 1 ? '결과 보기' : '다음 문제'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="guide-section" id="guide">
        <div className="section-inner">
          <div className="section-title">
            <h2>이런 말이 나오면 멈추세요.</h2>
            <p>사기 제안은 달콤한 조건과 급한 결정을 함께 요구합니다. 아래 신호가 겹칠수록 위험합니다.</p>
          </div>
          <div className="guide-grid">
            {guideCards.map(([number, title, body]) => (
              <article className="guide-card" key={number}>
                <strong>{number}</strong>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer>교육 및 캠페인 목적의 서비스입니다. 실제 출국, 송금, 개인정보 제출 전에는 반드시 공식 기관과 가족에게 확인하세요.</footer>
    </main>
  );
}
