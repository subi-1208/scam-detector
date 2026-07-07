import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'campaign-responses.json');

async function readResponses() {
  try {
    const raw = await readFile(dataFile, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeResponses(responses) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dataFile, JSON.stringify(responses, null, 2), 'utf8');
}

function aggregateResponses(responses) {
  const questions = {};

  responses.forEach((response) => {
    (response.answers || []).forEach((answer) => {
      if (!questions[answer.questionId]) {
        questions[answer.questionId] = {
          total: 0,
          scam: 0,
          safe: 0,
        };
      }
      questions[answer.questionId].total += 1;
      if (answer.selected === 'scam') questions[answer.questionId].scam += 1;
      if (answer.selected === 'safe') questions[answer.questionId].safe += 1;
    });
  });

  return {
    totalResponses: responses.length,
    questions,
  };
}

export async function GET() {
  const responses = await readResponses();
  return Response.json(aggregateResponses(responses));
}

export async function POST(request) {
  const body = await request.json();
  const responses = await readResponses();
  const response = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    age: body.age || '선택 안 함',
    score: Number(body.score || 0),
    total: Number(body.total || 0),
    answers: Array.isArray(body.answers) ? body.answers : [],
  };

  responses.push(response);
  await writeResponses(responses);

  return Response.json({
    ok: true,
    responseId: response.id,
    ...aggregateResponses(responses),
  });
}
