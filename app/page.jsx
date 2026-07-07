import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="home-shell">
      <section className="home-hero">
        <div>
          <p className="eyeline">청년 해외취업 사기방지 캠페인</p>
          <h1>문자로 시작되는 해외취업 제안, 먼저 의심하고 확인하세요.</h1>
          <p>
            실제처럼 보이는 채용 메시지를 풀어보며 위험 신호를 익히고, 이어서 사기 검증 DB에서
            의심 사례를 검색하거나 제보할 수 있습니다.
          </p>
          <div className="button-row">
            <Link className="primary-button" href="/campaign">
              캠페인 문제 풀기
            </Link>
            <Link className="ghost-button dark" href="/db">
              DB 바로가기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
