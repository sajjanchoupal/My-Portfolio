import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profile, navigation, highlights, projects, roles, skillGroups, education, certifications } from '../src/data/portfolio.js';

test('resume-backed profile and sections are present', () => {
  assert.equal(profile.name, 'Sajjan Choupal');
  assert.equal(roles.length, 2);
  assert.equal(projects.length, 3);
  assert.equal(highlights.length, 3);
  assert.equal(certifications.length, 3);
  assert.ok(skillGroups.length >= 5);
  assert.ok(education.degree.includes('Computer Science'));
  assert.ok(navigation.some(([id]) => id === 'projects'));
});

test('professional links and identifiers are valid', () => {
  assert.match(profile.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  assert.equal(new URL(profile.linkedin).protocol, 'https:');
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.ok(projects.every(p => p.details.length && p.stack.length));
  assert.equal(Object.hasOwn(profile, 'phone'), false);
});
