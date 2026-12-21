import { describe, expect, it } from 'vitest';
import { getWorldById } from '@/data/project-worlds.js';
import { archivedProjects, getGroupedLedger, projects, validateProjects, worldPointerProjects } from './index.js';

describe('projects ledger', () => {
  it('validates every project against the schema', () => {
    expect(validateProjects()).toEqual([]);
  });

  it('never uses archived as an anti-duplication hack for world projects', () => {
    for (const project of worldPointerProjects) {
      expect(project.status).not.toBe('archived');
      expect(project.visibility).toBe('world');
      expect(project.worldId).toBeTruthy();
      expect(getWorldById(project.worldId!)).toBeTruthy();
    }
  });

  it('archived list contains only truly archived entries', () => {
    for (const project of archivedProjects) {
      expect(project.status === 'archived' || project.isArchived).toBe(true);
    }
  });

  it('includes all active flagship ecosystems and excludes archived, absorbed, or old entries', () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const required of [
      'veasel',
      'agent-toolkit',
      'hornero-os',
      'dotfiles',
      'v-ecosystem',
      'vulpi',
      'vsl',
      'vtl',
      'rxv',
      'setup-v',
      'awesome-v',
      'create-awesome',
      'create-node-app',
      'create-python-app',
      'create-vlang-app',
      'create-rust-app',
      'recoil-devtools',
    ]) {
      expect(slugs.has(required), `Missing project slug: ${required}`).toBe(true);
    }

    expect(archivedProjects).toEqual([]);
    for (const excluded of [
      'agentic-workstation',
      'agentic-workstation-demo',
      'agentic-harness',
      'royal-linux-hornero',
      'rofi-themes',
      'react-webpack-starter',
      'cmathl',
      'onecontext',
      'hello-vsl',
      'v-pendulum-simulation',
      'fft-parallel',
      'informatica-unlp',
      'vlang-v-mascot',
      'gura',
      'github-actions-aur-publish',
    ]) {
      expect(slugs.has(excluded), `Excluded slug still present: ${excluded}`).toBe(false);
    }
  });

  it('never embeds dead or superseded URLs', () => {
    const serialized = JSON.stringify(projects);
    expect(serialized).not.toContain('ulises-jeremias.github.io/dotfiles');
    expect(serialized).not.toContain('create-awesome-rust-app.vercel.app');
    expect(serialized).not.toContain('github.com/vlang/vsl');
    expect(serialized).not.toContain('github.com/vlang/vtl');
  });

  it('groups ledger into Agentic / Personal DX / V / Create Awesome / Dev Tools in EN and ES', () => {
    const groupsEn = getGroupedLedger(projects, 'en');
    const groupsEs = getGroupedLedger(projects, 'es');
    const ids = groupsEn.map((g) => g.id);
    expect(ids).toEqual(['agentic', 'personal-dx', 'v', 'create-awesome', 'dev-tools']);
    expect(groupsEs).toHaveLength(groupsEn.length);
  });

  it('uses the canonical Awesome V repository and contributor role', () => {
    const awesomeV = projects.find((project) => project.slug === 'awesome-v');
    expect(awesomeV).toMatchObject({
      role: 'contributor',
      lastVerified: '2026-08-10',
      links: expect.arrayContaining([
        expect.objectContaining({ href: 'https://github.com/vlang/awesome-v', kind: 'repo' }),
        expect.objectContaining({ href: '/v#awesome-v', kind: 'world' }),
      ]),
    });
  });

  it('requires verifiedAt whenever metrics are present', () => {
    for (const project of projects) {
      if (project.metrics) {
        expect(project.metrics.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}/);
        expect(project.metrics.source).toBe('GENERATED_GITHUB_SOURCE');
      }
    }
  });
});
