import './globals.css';

export const metadata = {
  title: '청년 해외취업사기 방지 캠페인',
  description: '실제 사례 기반 해외취업 문자 판별 캠페인',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
