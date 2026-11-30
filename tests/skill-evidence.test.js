import test from 'node:test';
import assert from 'node:assert/strict';
import { experienceData, skillsData } from '../src/data/portfolio.js';
import { usedIn } from '../src/features/skills/skillEvidence.js';
import { generateFallbackResponse } from '../src/services/rookFallback.js';

test('Core frameworks link to confirmed Zoho app and component work', () => {
  const frameworks = skillsData.filter((skill) => /^core-/.test(skill.id));
  assert.equal(frameworks.length, 4);
  for (const skill of frameworks) {
    assert.match(skill.evidence, /Zoho iOS apps and reusable components/);
    assert.ok(experienceData[0].frameworkExperience.includes(skill.name));
    assert.equal(
      generateFallbackResponse(`Has Raj used ${skill.name}?`),
      experienceData[0].frameworkExperience,
    );
    assert.deepEqual(usedIn(skill), [
      { label: 'Zoho · iOS apps and components', href: '#experience' },
    ]);
  }
});

test('short project tags do not create false skill matches', () => {
  assert.deepEqual(usedIn({ name: 'Unmatched skill' }), []);
});
