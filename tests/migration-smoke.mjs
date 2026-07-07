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

assert.match(campaign, /이제 실제 사기 방지를 한번 경험해보세요/);
assert.match(campaign, /href="\/db"/);
assert.match(campaign, /onTouchStart/);
assert.match(campaign, /onTouchEnd/);
assert.match(campaign, /mobile-campaign-active/);
assert.match(styles, /max-width:\s*640px[\s\S]*\.mobile-campaign-active:not\(\.campaign-started\) \.quiz-section/);
assert.match(db, /해외취업 사기 검증 DB/);
assert.match(db, /익명 제보/);
assert.match(home, /href="\/campaign"/);
assert.doesNotMatch(campaign + db + home, /�|泥|\?댁쇅|\?ш린/);
