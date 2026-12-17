import test from 'node:test';
import assert from 'node:assert/strict';
import { ASSIGNMENT_CONTENT } from '../data/assignmentData';
import {
  validateAssignmentContent,
  EXPECTED_MEMBER_ORDER,
  EXPECTED_GATE_TITLES,
  EXPECTED_OECD_CODES,
  getSlideIndexForPresenter,
  clampSlideIndex,
} from './contentIntegrity';

test('assignment content passes all academic, slide, team, and reference integrity checks', () => {
  const result = validateAssignmentContent(ASSIGNMENT_CONTENT);
  assert.deepEqual(result.errors, []);
  assert.equal(result.valid, true);
});

test('OECD framework restricts strictly to Principles 2, 5, 6, and 8', () => {
  const codes = ASSIGNMENT_CONTENT.framework.principles.map((p) => p.code);
  assert.deepEqual(codes, [...EXPECTED_OECD_CODES]);
});

test('overview excludes Abdirizak photo and includes concise topic visuals', () => {
  const json = JSON.stringify(ASSIGNMENT_CONTENT.overview);
  assert.equal(json.includes('Abdirisak'), false);
  assert.equal(ASSIGNMENT_CONTENT.overview.cards.length, 3);
  assert.ok(ASSIGNMENT_CONTENT.overview.cards.every((c) => c.imageSrc.length > 0));
});

test('lecturer appears first with exact name and all 4 presenters jump to sequential slides', () => {
  assert.equal(
    ASSIGNMENT_CONTENT.team.lecturer.name,
    'Assoc. Prof. Dr. Idawati Binti Ibrahim',
  );
  assert.equal(ASSIGNMENT_CONTENT.team.lecturer.eyebrow, 'Course Lecturer');

  const names = ASSIGNMENT_CONTENT.team.members.map((m) => m.name);
  assert.deepEqual(names, [...EXPECTED_MEMBER_ORDER]);

  assert.equal(getSlideIndexForPresenter(ASSIGNMENT_CONTENT.slides, 1), 0);
  assert.equal(getSlideIndexForPresenter(ASSIGNMENT_CONTENT.slides, 2), 3);
  assert.equal(getSlideIndexForPresenter(ASSIGNMENT_CONTENT.slides, 3), 6);
  assert.equal(getSlideIndexForPresenter(ASSIGNMENT_CONTENT.slides, 4), 9);
  assert.equal(clampSlideIndex(-2, 12), 0);
  assert.equal(clampSlideIndex(99, 12), 11);
});

test('Five Gates Model preserves stage order and original-proposal disclaimer', () => {
  const titles = ASSIGNMENT_CONTENT.model.gates.map((g) => g.title);
  assert.deepEqual(titles, [...EXPECTED_GATE_TITLES]);
  assert.match(ASSIGNMENT_CONTENT.model.calloutText, /original group proposal/i);
});

test('all 26 references are clickable https URLs and PDF, PPTX, and Developer ZIP downloads exist', () => {
  assert.equal(ASSIGNMENT_CONTENT.references.items.length, 26);
  assert.ok(
    ASSIGNMENT_CONTENT.references.items.every((r) =>
      r.url.startsWith('https://'),
    ),
  );
  assert.equal(ASSIGNMENT_CONTENT.downloads.items.length, 3);
  assert.ok(ASSIGNMENT_CONTENT.downloads.items[0].href.endsWith('.pdf'));
  assert.ok(ASSIGNMENT_CONTENT.downloads.items[1].href.endsWith('.pptx'));
  assert.ok(ASSIGNMENT_CONTENT.downloads.items[2].href.endsWith('.zip'));
});
