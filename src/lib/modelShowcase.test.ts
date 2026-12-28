import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COSCI_CASE_FILMS,
  COSCI_COMPONENTS,
  COSCI_TRAJECTORY,
  SHOWCASE_MODELS,
  SPATIAL_PARTS,
  IDENTITY_STAGES,
  IDENTITY_BENCHMARKS,
  IDENTITY_CASE_STAGES,
  PERTURBATION_STAGES,
  PERTURBATION_MAIN,
  PERTURBATION_BUILDUP,
  PERTURBATION_OOD,
  PERTURBATION_DRUG,
  SPATIAL_REPRESENTATION,
  SPATIAL_GENERATION,
  matrixAxis,
  chapterIndexAt,
  formatClock,
  modelIdFromHash,
} from './modelShowcase';

test('four showcase models share one entry bar in hero order', () => {
  assert.deepEqual(
    SHOWCASE_MODELS.map((m) => m.name),
    ['Cyto.Spatial', 'Cyto.Identity', 'Cyto.Perturbation', 'Cyto.CoScientist']
  );
});

test('model hash parsing accepts only known ids', () => {
  assert.equal(modelIdFromHash('#model-coscientist'), 'coscientist');
  assert.equal(modelIdFromHash('#model-perturbation'), 'perturbation');
  assert.equal(modelIdFromHash('#model-unknown'), null);
  assert.equal(modelIdFromHash('#models'), null);
});

test('Re²Act hotspots follow the two loops, the main agent and the memory row in Fig. 1a', () => {
  assert.deepEqual(COSCI_COMPONENTS.map((c) => c.id), ['search', 'control', 'context', 'agent', 'subagents', 'meta-review', 'skills']);
  const [search, control, context, agent, subagents, review, skills] = COSCI_COMPONENTS;
  assert.ok(search.hotspot.x + search.hotspot.w < agent.hotspot.x);
  assert.ok(agent.hotspot.x + agent.hotspot.w < control.hotspot.x);
  assert.ok(review.hotspot.y + review.hotspot.h < search.hotspot.y);
  assert.equal(review.relatedRegions?.length, 1);
  assert.equal(review.relatedRegions?.[0].optional, true);
  assert.ok(subagents.hotspot.x + subagents.hotspot.w < context.hotspot.x);
  assert.ok(context.hotspot.x + context.hotspot.w < skills.hotspot.x);
  for (const loop of [search, control]) {
    assert.ok(loop.hotspot.y < agent.hotspot.y);
    assert.ok(loop.hotspot.y + loop.hotspot.h > agent.hotspot.y + agent.hotspot.h);
    assert.ok(loop.hotspot.y + loop.hotspot.h < context.hotspot.y);
  }
});

test('hotspots stay inside their figure', () => {
  const all = [
    ...COSCI_COMPONENTS.flatMap((c) => [c.hotspot, ...(c.relatedRegions ?? [])]),
    ...COSCI_TRAJECTORY.map((s) => s.hotspot),
    ...SPATIAL_PARTS.map((p) => p.hotspot),
    ...IDENTITY_STAGES.map((p) => p.hotspot),
    ...PERTURBATION_STAGES.map((p) => p.hotspot),
  ];
  for (const h of all) {
    assert.ok(h.x >= 0 && h.y >= 0, 'origin inside');
    assert.ok(h.x + h.w <= 100.01 && h.y + h.h <= 100.01, 'extent inside');
  }
});

test('case films have ordered chapters within their duration', () => {
  assert.equal(COSCI_CASE_FILMS.length, 5);
  for (const f of COSCI_CASE_FILMS) {
    assert.equal(f.chapters[0].start, 0);
    for (let i = 1; i < f.chapters.length; i++) {
      assert.ok(f.chapters[i].start > f.chapters[i - 1].start);
    }
    assert.ok(f.chapters[f.chapters.length - 1].start < f.duration);
    assert.match(f.video, /^\/assets\/coscientist\/videos\/.+\.mp4$/);
  }
});

test('chapterIndexAt and formatClock', () => {
  const film = COSCI_CASE_FILMS[0];
  assert.equal(chapterIndexAt(film, 0), 0);
  assert.equal(chapterIndexAt(film, film.chapters[2].start + 0.1), 2);
  assert.equal(chapterIndexAt(film, film.duration), 3);
  assert.equal(formatClock(73.4), '01:13');
  assert.equal(formatClock(-3), '00:00');
});

test('benchmark matrices are rectangular and include SUDOKU', () => {
  for (const b of [...SPATIAL_REPRESENTATION, ...SPATIAL_GENERATION]) {
    assert.ok(b.methods.some((m) => m.name === 'SUDOKU'));
    for (const m of b.methods) assert.equal(m.values.length, b.columns.length, `${b.id}/${m.name}`);
  }
});

test('matrixAxis covers negatives', () => {
  assert.deepEqual(matrixAxis([-0.094, 0.765]), [-0.1, 0.8]);
  assert.deepEqual(matrixAxis([0.2, 0.5]), [0, 0.5]);
});

test('method case films carry no metric boxes (numbers live in the results section)', () => {
  for (const f of COSCI_CASE_FILMS) {
    if (f.track === 'method') assert.equal(f.metrics.length, 0, f.id);
  }
});

test('PerturbOracle perturbation benchmarks lead all primary PerturbQA metrics and cover buildup, OOD, and unseen compounds', () => {
  const oracleMain = PERTURBATION_MAIN.find((r) => r.paradigm === 'ours');
  assert.ok(oracleMain);
  for (const row of PERTURBATION_MAIN) {
    assert.ok(oracleMain.deF1 >= row.deF1);
    assert.ok(oracleMain.deWgBAcc >= row.deWgBAcc);
    assert.ok(oracleMain.dePgAuroc >= row.dePgAuroc);
    assert.ok(oracleMain.dirF1 >= row.dirF1);
    assert.ok(oracleMain.dirWgBAcc >= row.dirWgBAcc);
    assert.ok(oracleMain.dirPgAuroc >= row.dirPgAuroc);
  }
  assert.equal(PERTURBATION_BUILDUP.length, 7);
  assert.equal(PERTURBATION_OOD.length, 3);
  assert.equal(PERTURBATION_DRUG.length, 6);
});

test('scVerity identity benchmarks lead every cohort in both accuracy and Macro-F1 and improve across verification stages', () => {
  assert.equal(IDENTITY_BENCHMARKS.length, 4);
  for (const cohort of IDENTITY_BENCHMARKS) {
    const ours = cohort.rows.find((r) => r.paradigm === 'ours');
    assert.ok(ours, cohort.id);
    for (const row of cohort.rows) {
      assert.ok(ours.acc >= row.acc, `${cohort.id} acc vs ${row.method}`);
      assert.ok(ours.macroF1 >= row.macroF1, `${cohort.id} f1 vs ${row.method}`);
    }
  }
  assert.equal(IDENTITY_CASE_STAGES.length, 3);
  assert.ok(IDENTITY_CASE_STAGES[1].acc > IDENTITY_CASE_STAGES[0].acc);
  assert.ok(IDENTITY_CASE_STAGES[2].acc > IDENTITY_CASE_STAGES[1].acc);
  assert.ok(IDENTITY_CASE_STAGES[2].macroF1Pct > IDENTITY_CASE_STAGES[1].macroF1Pct);
});
