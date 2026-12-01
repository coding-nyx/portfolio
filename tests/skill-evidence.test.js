import test from 'node:test';
import assert from 'node:assert/strict';
import { experienceData, skillsData } from '../src/data/portfolio.js';
import { SKILL_GROUPS, usedIn } from '../src/features/skills/skillEvidence.js';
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

test('Android and Kotlin skills link to all matching Android and Kotlin projects', () => {
  for (const id of ['kotlin', 'android-compose']) {
    const skill = skillsData.find((entry) => entry.id === id);
    assert.ok(skill, `Missing skill ${id}`);
    assert.deepEqual(usedIn(skill), [
      { label: 'Hermes Companion', href: '#projects' },
      { label: 'Hands', href: '#projects' },
    ]);
  }
});

test('MCP skill links to Zoho tooling and every MCP-tagged project', () => {
  const mcp = skillsData.find((entry) => entry.id === 'mcp');
  assert.ok(mcp, 'Missing MCP skill');
  assert.deepEqual(usedIn(mcp), [
    { label: 'Zoho · component integration tooling', href: '#experience' },
    { label: 'Hands', href: '#projects' },
    { label: 'Tally', href: '#projects' },
    { label: 'WorkTracker', href: '#projects' },
    { label: 'Ara → Agent OS', href: '#projects' },
  ]);
});

test('Zoho Catalyst keeps inline evidence without a self-referential section link', () => {
  const catalyst = skillsData.find((entry) => entry.id === 'catalyst');
  assert.ok(catalyst?.evidence.includes('Zoho Catalyst'));
  assert.deepEqual(usedIn(catalyst), []);
});

test('expanded mobile skill clusters and evidence links cover architecture, diagnostics and testing', () => {
  assert.deepEqual(
    SKILL_GROUPS.map((group) => group.name),
    [
      'Mobile — iOS & Android',
      'Architecture, Packaging & Data',
      'Testing, CI/CD & Diagnostics',
      'Web, Systems & AI Tooling',
    ],
  );
  for (const id of ['instruments', 'mvvm-clean', 'swift-concurrency', 'cicd']) {
    const skill = skillsData.find((entry) => entry.id === id);
    assert.ok(skill?.evidence, `Missing evidence for ${id}`);
    assert.deepEqual(usedIn(skill), [
      { label: 'Zoho · iOS apps and components', href: '#experience' },
    ]);
  }
  const rest = skillsData.find((entry) => entry.id === 'rest-graphql');
  assert.deepEqual(usedIn(rest), [
    { label: 'Zoho · iOS apps and components', href: '#experience' },
    { label: 'Tally', href: '#projects' },
    { label: 'Hands', href: '#projects' },
  ]);
  const xctest = skillsData.find((entry) => entry.id === 'xctest');
  assert.ok(xctest?.evidence.includes('XCTest') || xctest?.evidence.includes('Zoho'));
});
