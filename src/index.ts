import { github } from '@vmvarela/semantic-release-shared';
import type { PluginContext, PrepareResult } from '@vmvarela/semantic-release-shared';

export async function verifyConditions(config: unknown, context: PluginContext): Promise<void> {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) throw new Error('[rpm] GH_TOKEN or GITHUB_TOKEN required');
  if (!process.env.RPM_DISPATCH_REPO) throw new Error('[rpm] RPM_DISPATCH_REPO env required');
  context.logger.log('[rpm] Config valid');
}

export async function publish(config: unknown, context: PluginContext): Promise<PrepareResult> {
  const version = context.nextRelease.version;
  const dispatchRepo = process.env.RPM_DISPATCH_REPO as string;
  await github.dispatchRepoEvent(dispatchRepo, 'rpm-publish', {
    version,
    source_repo: context.repositoryUrl,
  });
  context.logger.log(`[rpm] Dispatched rpm-publish for v${version}`);
  return { artifacts: [], version };
}
