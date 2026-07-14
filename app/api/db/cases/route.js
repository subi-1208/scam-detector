import { NextResponse } from 'next/server';

import { getSupabaseServerClient } from '../../../../lib/supabase-server.js';

export const dynamic = 'force-dynamic';

function toClientCase(row) {
  return {
    id: row.id,
    title: row.title,
    rawText: row.raw_text,
    country: row.country,
    platform: row.platform,
    contact: row.contact,
    salary: row.salary,
    reportCount: row.report_count,
    riskScore: row.risk_score,
    redFlags: Array.isArray(row.red_flags) ? row.red_flags : [],
    source: row.source,
    status: row.status,
    createdAt: row.created_at,
  };
}

function toDatabaseCase(input) {
  return {
    id: String(input.id || `case-${Date.now()}`),
    title: String(input.title || '').trim().slice(0, 160),
    raw_text: String(input.rawText || input.raw_text || '').trim().slice(0, 1500),
    country: String(input.country || '기타').trim().slice(0, 60),
    platform: String(input.platform || '기타').trim().slice(0, 80),
    contact: String(input.contact || '').trim().slice(0, 140),
    salary: String(input.salary || '').trim().slice(0, 100),
    report_count: Number(input.reportCount || input.report_count || 1),
    risk_score: Math.max(0, Math.min(100, Number(input.riskScore || input.risk_score || 0))),
    red_flags: Array.isArray(input.redFlags) ? input.redFlags : Array.isArray(input.red_flags) ? input.red_flags : [],
    source: String(input.source || '익명 제보').trim().slice(0, 80),
    status: String(input.status || 'Unverified').trim().slice(0, 40),
  };
}

export async function GET() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json(
      { cases: [], source: 'local', message: 'Supabase environment variables are not configured.' },
      { status: 200 },
    );
  }

  const { data, error } = await supabase
    .from('job_scam_cases')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ cases: data.map(toClientCase), source: 'supabase' });
}

export async function POST(request) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase environment variables are not configured.' },
      { status: 503 },
    );
  }

  const payload = await request.json();
  const row = toDatabaseCase(payload);

  if (!row.title || !row.raw_text) {
    return NextResponse.json({ error: 'title and rawText are required.' }, { status: 400 });
  }

  const { data, error } = await supabase.from('job_scam_cases').insert(row).select('*').single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ case: toClientCase(data), source: 'supabase' }, { status: 201 });
}
