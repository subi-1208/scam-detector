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
assert.match(db, /해외취업 사기 검증 DB/);
assert.match(db, /익명 제보/);
assert.match(home, /href="\/campaign"/);
assert.match(db, /loadSupabaseCases/);
assert.match(db, /saveSupabaseCase/);
assert.match(supabaseRoute, /job_scam_cases/);
assert.match(supabaseSchema, /enable row level security/);
assert.doesNotMatch(campaign + db + home, /�|泥|\?댁쇅|\?ш린/);
