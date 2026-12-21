import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assignmentValuesDiffer,
  serializeAssignmentSqlValue,
} from './assignment-payload.ts';

test('assignmentValuesDiffer ignores PostgreSQL jsonb key reordering', () => {
  const pgJsonbOrder = {
    id: 'eval-1',
    mode: 'self',
    type: 'mcq',
    points: 2,
    allowMultiple: false,
    spaced: { enabled: true, box: 1 },
  };
  const alphabeticalOrder = {
    allowMultiple: false,
    id: 'eval-1',
    mode: 'self',
    points: 2,
    spaced: { box: 1, enabled: true },
    type: 'mcq',
  };

  assert.equal(assignmentValuesDiffer(pgJsonbOrder, alphabeticalOrder), false);
  assert.equal(
    assignmentValuesDiffer(pgJsonbOrder, { ...alphabeticalOrder, points: 3 }),
    true,
  );
});

test('assignmentValuesDiffer compares arrays and scalar fields accurately', () => {
  assert.equal(assignmentValuesDiffer(['A', 'B'], ['A', 'B']), false);
  assert.equal(assignmentValuesDiffer(['A', 'B'], ['B', 'A']), true);
  assert.equal(assignmentValuesDiffer(0, 0), false);
  assert.equal(assignmentValuesDiffer(null, ''), true);
  assert.equal(assignmentValuesDiffer(null, undefined), false);
});

test('serializeAssignmentSqlValue JSON-encodes jsonb arrays and objects for node-pg', () => {
  assert.equal(
    serializeAssignmentSqlValue('options', ['Opción 1', 'Opción "2"']),
    '["Opción 1","Opción \\"2\\""]',
  );
  assert.equal(
    serializeAssignmentSqlValue('settings', { b: 1, a: [true, false] }),
    '{"a":[true,false],"b":1}',
  );
  assert.equal(serializeAssignmentSqlValue('slug', 's123/clase-1'), 's123/clase-1');
  assert.equal(serializeAssignmentSqlValue('points', 5), 5);
});
