import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="home-shell">
      <section className="home-hero">
        <div>
          <p className="eyeline">청년 해외취업 사기방지 캠페인</p>
          <h1>문자 한 통을 보고, 먼저 멈춰서 확인하세요.</h1>
          <p>
            실제 사례를 바탕으로 만든 해외취업 문자 판별 캠페인입니다.
            휴대폰 속 메시지를 보고 사기인지 진짜 취업공고인지 직접 골라보세요.
          </p>
          <div className="button-row">
            <Link className="primary-button" href="/campaign">
              캠페인 시작
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
