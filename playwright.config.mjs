import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  // One name per picture, without browser or system: they are made in one container.
  snapshotPathTemplate: 'baselines/page/{arg}{ext}',
  outputDir: 'test-results',
  // A missing picture is a finding and not something a run makes up for itself.
  updateSnapshots: 'none',
  reporter: 'list',
});
