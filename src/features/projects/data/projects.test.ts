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

  it('includes all audited flagship and independent entries (Veasel, Vulpi, Vlang Science, Gura, cmathl, Royal Linux)', () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const required of [
      'veasel',
      'agent-toolkit',
      'agentic-workstation',
      'agentic-workstation-demo',
      'agentic-harness',
      'hornero-os',
      'dotfiles',
      'v-ecosystem',
      'vulpi',
      'vsl',
      'vtl',
      'rxv',
      'setup-v',
      'awesome-v',
      'hello-vsl',
      'create-node-app',
      'create-python-app',
      'create-vlang-app',
      'create-rust-app',
      'gura',
      'recoil-devtools',
      'cmathl',
      'royal-linux-hornero',
      'react-webpack-starter',
      'github-actions-aur-publish',
      'v-pendulum-simulation',
      'onecontext',
      'informatica-unlp',
      'fft-parallel',
      'rofi-themes',
    ]) {
      expect(slugs.has(required), `Missing project slug: ${required}`).toBe(true);
    }
  });

  it('never embeds dead or superseded URLs', () => {
    const serialized = JSON.stringify(projects);
    expect(serialized).not.toContain('ulises-jeremias.github.io/dotfiles');
    expect(serialized).not.toContain('create-awesome-rust-app.vercel.app');
    expect(serialized).not.toContain('github.com/vlang/vsl');
    expect(serialized).not.toContain('github.com/vlang/vtl');
  });

  it('groups ledger into Agentic / Personal DX / V / Create Awesome / Dev tools / Experiments in EN and ES', () => {
    const groupsEn = getGroupedLedger(projects, 'en');
    const groupsEs = getGroupedLedger(projects, 'es');
    const ids = groupsEn.map((g) => g.id);
    expect(ids).toContain('personal-dx');
    expect(ids).toContain('agentic');
    expect(ids).toContain('v');
    expect(ids).toContain('create-awesome');
    expect(ids).toContain('dev-tools');
    expect(ids).toContain('experiments');
    expect(groupsEs).toHaveLength(groupsEn.length);
  });

  it('classifies recoil-devtools as maintained selected work with upstream-archived context (#398)', () => {
    const recoil = projects.find((p) => p.slug === 'recoil-devtools');
    const mascot = projects.find((p) => p.slug === 'vlang-v-mascot');
    expect(recoil).toMatchObject({
      group: 'dev-tools',
      status: 'maintained',
      role: 'maintainer',
      featured: false,
      visibility: 'public',
    });
    expect(recoil?.summary.toLowerCase()).toContain('maintained');
    expect(recoil?.summary.toLowerCase()).toContain('upstream recoil is archived');
    expect(recoil?.lastVerified).toBe('2026-09-30');
    expect(recoil?.metrics).toBeUndefined();
    expect(mascot).toMatchObject({
      featured: false,
      role: 'contributor',
    });
    expect(mascot?.licenseNote).toMatch(/CC BY-NC/i);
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
