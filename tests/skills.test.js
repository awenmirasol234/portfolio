import test from 'node:test';
import assert from 'node:assert/strict';
import { groupSkillsIntoRows } from '../src/lib/skills.js';

test('flattens skill groups and distributes items across rows', () => {
  const groups = [
    { category: 'Frontend', items: [{ name: 'React' }, { name: 'CSS' }] },
    { category: 'Backend', items: [{ name: 'Node' }, { name: 'SQL' }] },
  ];

  const rows = groupSkillsIntoRows(groups, 3);

  assert.equal(rows.length, 3);
  assert.deepEqual(rows[0], [
    { name: 'React', category: 'Frontend' },
    { name: 'SQL', category: 'Backend' },
  ]);
  assert.deepEqual(rows[1], [{ name: 'CSS', category: 'Frontend' }]);
  assert.deepEqual(rows[2], [{ name: 'Node', category: 'Backend' }]);
});
