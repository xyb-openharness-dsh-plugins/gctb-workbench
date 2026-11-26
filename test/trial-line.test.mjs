import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Workbench } from '../dsh/workbench.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadTrialMatch() {
  const code = readFileSync(join(ROOT, 'prototypes', 'v0.2', 'trial-match.js'), 'utf8');
  const g = {};
  const fn = new Function('window', 'globalThis', code + '; return window.TrialMatch;');
  return fn(g, g);
}

test('trial-match pure function: relevant and irrelevant GCTB trials', () => {
  const TM = loadTrialMatch();
  const factsFull = {
    conditionNote: '骶骨不可切除骨巨细胞瘤（Campanacci III 级）',
    pathologyConfirmed: '已确认 H3F3A G34W 阳性骨巨细胞瘤病理',
    genomicStatus: 'H3F3A G34W 突变阳性',
    preferInterventional: true
  };

  const rel = TM.matchTrial(factsFull, {
    title: 'Phase II Study of Denosumab in Giant Cell Tumor of Bone',
    studyType: 'Interventional',
    status: 'Recruiting'
  });
  assert.equal(rel.pct, 100);
  assert.equal(rel.comparable, 4);

  const irrel = TM.matchTrial(factsFull, {
    title: 'Observational registry for healthy volunteers',
    studyType: 'Observational',
    status: 'Completed'
  });
  assert.ok(irrel.pct !== null && irrel.pct <= 50);
  assert.equal(irrel.evidence[0].status, 'mismatch');

  const sparse = TM.matchTrial({ conditionNote: '骨巨细胞瘤' }, { title: 'GCTB Study', studyType: '' });
  assert.equal(sparse.pct, null);
  assert.equal(sparse.tier, 'insufficient');
});

test('Workbench.trialMatch returns full-table total === manifest.recordCount and honestyNote', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gctb-trial-'));
  const wb = new Workbench({ root: dir, tokenFile: join(dir, 'tok') });
  try {
    const mf = JSON.parse(readFileSync(join(ROOT, 'research', 'gctb', 'manifest.json'), 'utf8'));
    const res = wb.trialMatch('Giant Cell Tumor');
    assert.equal(res.total, mf.recordCount);
    assert.match(res.honestyNote, /未核实/);
    assert.match(res.honestyNote, /需人工核对/);
    assert.match(res.honestyNote, /快照会过期/);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
