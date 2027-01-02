import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { allProjects, categories, featuredOrder, featuredProjects, publicDemoCount, projectEvidence, previewEvidence } from '../src/data/projects.ts';
const publicSources: string[] = JSON.parse(readFileSync(new URL('./public-sources.json', import.meta.url), 'utf8'));

test('catalog categories, IDs and featured references are consistent', () => {
  assert.equal(new Set(categories.map(c => c.id)).size, categories.length);
  assert.equal(new Set(allProjects.map(p => p.id)).size, allProjects.length);
  assert.equal(new Set(featuredOrder).size, featuredOrder.length);
  assert.deepEqual(featuredProjects.map(p => p.id), featuredOrder);
  assert.equal(allProjects.filter(p => p.featured).length, featuredOrder.length);
  for (const p of allProjects) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    assert.ok(p.title.trim() && p.description.trim() && p.tech.length);
  }
});

test('only audited public source links and credential-free HTTPS demo origins', () => {
  const repos = allProjects.flatMap(p => p.github ? [p.github] : []);
  assert.equal(new Set(repos.map(u => u.toLowerCase())).size, repos.length);
  assert.deepEqual([...repos].sort(), [...publicSources].sort());
  for (const p of allProjects) {
    if (p.github) assert.match(p.github, /^https:\/\/github\.com\/JSR2406\/[\w.-]+$/);
    if (p.live) {
      const url = new URL(p.live);
      assert.equal(url.protocol, 'https:');
      assert.match(url.hostname, /^[a-z0-9-]+\.vercel\.app$/);
      assert.equal(url.pathname, '/');
      assert.ok(!url.username && !url.password && !url.port && !url.search && !url.hash);
    }
    if (p.status?.includes('Private')) assert.ok(!p.github && !p.live);
    if (p.demoRequiresSignIn) assert.ok(p.live);
  }
});

test('demo availability is not implied by a configured URL', () => {
  const demos = allProjects.filter(p => p.live);
  assert.equal(new Set(demos.map(p => p.live)).size, demos.length);
  assert.equal(publicDemoCount, demos.filter(p => !p.demoRequiresSignIn).length);
  for (const p of demos) {
    assert.equal(previewEvidence(p), p.demoRequiresSignIn ? 'Sign-in required' : 'Configured demo · availability not verified');
    assert.ok(projectEvidence(p).length > 0);
  }
  assert.equal(allProjects.find(p => p.id === 'gdg-hackathon')?.live, undefined);
});

test('empty repositories and unsupported user count not advertised', () => {
  assert.ok(!allProjects.some(p => ['student-query', 'sambhav-2025'].includes(p.id)));
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.ok(!app.includes('100+ organic users'));
  assert.ok(!app.includes('finsight-v2-lime'));
});

test('VentureOS and SkillsBridge catalogue evidence is specific and bounded', () => {
  const venture = allProjects.find(p => p.id === 'ventureos')!;
  const skills = allProjects.find(p => p.id === 'skills-bridge')!;
  assert.match(venture.description, /50 programme records/);
  assert.match(venture.description, /current calls are not confirmed/);
  assert.ok(venture.tech.includes('PostgreSQL') && venture.tech.includes('LSA'));
  assert.ok(!venture.tech.includes('Next.js') && !venture.tech.includes('MiniLM'));
  assert.ok(!venture.live && !venture.github);
  assert.match(skills.description, /2nd position at DevFusion, IIT Bombay/);
});
