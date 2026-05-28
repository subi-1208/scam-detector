import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const riskRules = [
  {
    id: 'high-income',
    label: '고수익 보장 표현',
    weight: 22,
    patterns: [/고수익|고액|고소득|수익\s*보장|월급\s*보장|월\s*[4-9]\d{2,}\s*만?\s*원|월\s*[1-9]\d{3,}\s*만?\s*원/i],
  },
  {
    id: 'sns-messenger',
    label: 'SNS·메신저 중심 모집',
    weight: 14,
    patterns: [/텔레그램|카카오톡|오픈채팅|인스타그램|페이스북|디엠|DM|메신저/i],
  },
  {
    id: 'no-experience',
    label: '무경험·무자격 고액 일자리',
    weight: 14,
    patterns: [/초보\s*가능|무경험|경력\s*무관|학력\s*무관|외국어\s*불필요|누구나\s*가능/i],
  },
  {
    id: 'fast-departure',
    label: '빠른 출국·비용 지원 유도',
    weight: 18,
    patterns: [/즉시\s*출국|빠른\s*출국|항공권\s*지원|숙소\s*제공|숙식\s*제공|비자\s*지원|체류비\s*지원/i],
  },
  {
    id: 'passport-phone',
    label: '여권·신분증·휴대폰 제출 요구',
    weight: 30,
    patterns: [/여권\s*(보관|제출|맡)|신분증\s*(보관|제출|맡)|휴대폰\s*(보관|제출|맡)|핸드폰\s*(보관|제출|맡)/i],
  },
  {
    id: 'vague-work',
    label: '업무 내용이 모호하거나 범죄 조직과 유사',
    weight: 18,
    patterns: [/온라인\s*홍보|고객\s*상담|투자\s*상담|리딩방|코인|가상자산|카지노|도박|보이스피싱|TM|환전/i],
  },
  {
    id: 'hidden-company',
    label: '회사·계약 정보 부족',
    weight: 16,
    patterns: [/회사명\s*(비공개|추후|면접\s*후)|비밀\s*유지|계약서\s*없|사업자\s*정보\s*없|주소\s*비공개/i],
  },
  {
    id: 'danger-region',
    label: '최근 취업사기 주의 지역 언급',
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
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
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
  const start = Math.max(0, match.index - 38);
  const end = Math.min(text.length, match.index + match[0].length + 38);
  return text.slice(start, end).trim();
}

function analyzePage(url, html) {
  const title = extractTitle(html);
  const text = cleanHtml(`${title} ${html}`).slice(0, 120000);
  const signals = [];
  let score = 0;

  for (const rule of riskRules) {
    const matchedPattern = rule.patterns.find((pattern) => pattern.test(text));
    if (matchedPattern) {
      score += rule.weight;
      signals.push({
        id: rule.id,
        label: rule.label,
        weight: rule.weight,
        evidence: getEvidence(text, matchedPattern),
      });
    }
  }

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
              sendJson(res, 502, { error: `해당 사이트가 ${response.status} 응답을 반환했습니다.` });
              return;
            }
            if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
              sendJson(res, 415, { error: 'HTML 채용공고 페이지가 아니어서 내용을 분석할 수 없습니다.' });
              return;
            }

            const html = await response.text();
            sendJson(res, 200, analyzePage(target.toString(), html));
          } catch (error) {
            const message =
              error.name === 'AbortError'
                ? '사이트 응답 시간이 너무 깁니다. 잠시 후 다시 시도하세요.'
                : '링크를 불러오지 못했습니다. 로그인, 접속 차단, 잘못된 URL일 수 있습니다.';
            sendJson(res, 400, { error: message });
          }
        });
      },
    },
  ],
});
