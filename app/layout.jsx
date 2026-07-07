import './globals.css';

export const metadata = {
  title: '청년 해외취업 사기방지 캠페인',
  description: '해외취업 사기 위험 신호를 퀴즈로 익히고 의심 사례를 검증 DB에서 확인하는 캠페인 서비스',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
