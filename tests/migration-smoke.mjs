import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();

function readRoute(route) {
  const path = join(root, 'app', route, 'page.jsx');
  assert.ok(existsSync(path), `Missing route file: app/${route}/page.jsx`);
  return readFileSync(path, 'utf8');
}

const campaign = readRoute('campaign');
const db = readRoute('db');
const home = readFileSync(join(root, 'app', 'page.jsx'), 'utf8');
const styles = readFileSync(join(root, 'app', 'globals.css'), 'utf8');
const supabaseRoute = readFileSync(join(root, 'app', 'api', 'db', 'cases', 'route.js'), 'utf8');
const supabaseSchema = readFileSync(join(root, 'supabase', 'schema.sql'), 'utf8');

assert.match(campaign, /src="\/campaign\.html"/);
assert.match(styles, /max-width:\s*640px[\s\S]*\.mobile-campaign-active:not\(\.campaign-started\) \.quiz-section/);
assert.match(db, /청년 해외취업 사기예방 DB/);
assert.match(db, /메신저 ID, 전화번호, 공고 링크를 검색하세요/);
assert.match(db, /신고 등록/);
assert.match(db, /DB에 등록된 유사 사례가 있습니다/);
assert.match(db, /입력 내용 위험도 분석/);
assert.match(db, /DB 미등록이어도 입력한 공고문\/문자 자체의 위험 표현을 분석합니다/);
assert.match(db, /감지된 위험 표현/);
assert.match(home, /href="\/campaign"/);
assert.match(db, /loadSupabaseCases/);
assert.match(db, /saveSupabaseCase/);
assert.match(supabaseRoute, /job_scam_cases/);
assert.match(supabaseSchema, /enable row level security/);
