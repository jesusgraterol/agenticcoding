import type { ITranscriptMessage } from '../../content/index.ts';
import type { IWorkflowSkill } from '../../site.config.ts';

/*
 * Example transcripts for every step except jg-execute, whose two modes are defined below. They
 * follow one fictional feature, organization API keys, from the first idea to a pushed commit.
 */
export const STEP_EXAMPLES: Record<Exclude<IWorkflowSkill, 'jg-execute'>, ITranscriptMessage[]> = {
  'jg-brainstorm': [
    {
      invocation: 'jg-brainstorm',
      speaker: 'developer',
      text: 'Organization API keys: a new keys table with its own CRUD endpoints?',
    },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: 'Recommended direction' },
          { kind: 'text', text: '- Give personal tokens an organization owner' },
          { kind: 'text', text: '- Reuse their hashing, scopes, and revocation' },
          { kind: 'heading', text: 'Still open' },
          { kind: 'text', text: '- Do keys outlive the admin who created them?' },
        ],
        title: 'Summary to plan from',
      },
      speaker: 'agent',
      text: 'src/tokens/ already owns hashing, scopes, and revocation. A second table would duplicate all three.',
    },
  ],
  'jg-plan': [
    { invocation: 'jg-plan', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: '# Plan: Organization API keys' },
          { kind: 'muted', text: '## Desired final behavior' },
          { kind: 'text', text: 'Organization admins create, scope, rotate, and revoke keys.' },
          { kind: 'muted', text: '## Files to change' },
          { kind: 'text', text: 'src/tokens/token.model.ts, token.service.ts, routes.ts' },
          { kind: 'heading', text: '## Approval required' },
        ],
        title: 'jg-plans/1792040000_org-api-keys/plan.md',
      },
      speaker: 'agent',
      text: 'Plan saved. Approve it to start.',
    },
  ],
  'jg-challenge-plan': [
    { invocation: 'jg-challenge-plan', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: '## Challenges' },
          {
            kind: 'text',
            text: '1. The plan never says what happens to keys when their creator leaves.',
          },
          { kind: 'heading', text: '## Developer decisions required' },
          {
            kind: 'text',
            text: '1. Keep those keys? Recommended: yes, the organization owns them.',
          },
          { kind: 'heading', text: '## Recommendation' },
          { kind: 'text', text: 'Plan revision required before proceeding' },
        ],
        status: { label: 'Revision required', tone: 'warning' },
        title: 'Challenge',
      },
      speaker: 'agent',
    },
    {
      invocation: 'jg-plan',
      speaker: 'developer',
      text: 'Keep the keys; they survive their creator.',
    },
  ],
  'jg-challenge-session': [
    {
      invocation: 'jg-challenge-session org-api-keys',
      speaker: 'developer',
      text: 'From a fresh session in another coding agent.',
    },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: '## Challenges' },
          {
            kind: 'text',
            text: '1. Any member can rotate an organization key; the plan limits only creation to admins.',
          },
          { kind: 'heading', text: '## Recommendation' },
          { kind: 'text', text: 'Revision required before proceeding' },
        ],
        status: { label: 'Revision required', tone: 'warning' },
        title: 'Challenge from another session',
      },
      speaker: 'agent',
      text: "The plan's own challenge passed this. Paste this answer into the planning session with jg-feedback.",
    },
    {
      invocation: 'jg-feedback',
      speaker: 'developer',
      text: 'Pasted into the planning session: only admins rotate keys.',
    },
  ],
  'jg-breakdown': [
    { invocation: 'jg-breakdown', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: '## Milestone 1: Organization-owned tokens' },
          { kind: 'heading', text: '## Milestone 2: Admin endpoints and scopes' },
          { kind: 'heading', text: '## Milestone 3: Rotation and audit events' },
          { kind: 'heading', text: '## Approval required' },
        ],
        title: 'milestones.md',
      },
      speaker: 'agent',
      text: 'Three milestones, each with its own checks and review checkpoint.',
    },
  ],
  'jg-debug': [
    {
      invocation: 'jg-debug',
      speaker: 'developer',
      text: 'A rotated key still authenticates for a few minutes. Diagnose and fix it directly.',
    },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: 'Reproduce' },
          { kind: 'text', text: 'FAIL  rejects the previous key after rotation' },
          { kind: 'heading', text: 'Fix: src/tokens/token-cache.ts' },
          { kind: 'removed', text: 'const cacheKey = `token:${ownerId}`;' },
          { kind: 'added', text: 'const cacheKey = `token:${tokenHash}`;' },
          { kind: 'heading', text: 'Verify' },
          { kind: 'text', text: 'PASS  rejects the previous key after rotation' },
        ],
        status: { label: 'Fixed', tone: 'success' },
        title: 'Cause, fix, and regression test',
      },
      speaker: 'agent',
      text: 'The auth cache was keyed by owner, so the old key stayed cached. session-cache.ts has the same pattern; reported, not changed.',
    },
  ],
  'jg-debug-session': [
    {
      invocation: 'jg-debug-session org-api-keys',
      speaker: 'developer',
      text: 'Why did the run stop during milestone 3?',
    },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: 'Evidence' },
          { kind: 'text', text: 'The audit event test failed the same way after three fixes' },
          { kind: 'text', text: 'The test database has no audit_events table' },
          { kind: 'heading', text: 'Cause' },
          { kind: 'text', text: 'Confirmed: the test setup skips the new migration' },
          { kind: 'heading', text: 'Next step' },
          { kind: 'text', text: 'jg-execute: run the migration in the test setup' },
        ],
        status: { label: 'Cause found', tone: 'success' },
        title: 'Why the session stopped',
      },
      speaker: 'agent',
      text: 'Nothing has changed yet. The fix is small enough to make directly if you ask for it.',
    },
  ],
  'jg-pause': [
    { invocation: 'jg-pause', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: 'Done' },
          { kind: 'text', text: 'Rotation endpoint and its integration tests' },
          { kind: 'heading', text: 'Half-finished' },
          { kind: 'text', text: 'Audit event schema: drafted, not wired in' },
          { kind: 'heading', text: 'To resume' },
          { kind: 'text', text: 'Say continue' },
        ],
        status: { label: 'Paused', tone: 'neutral' },
        title: 'Where things stand',
      },
      speaker: 'agent',
      text: 'Stopped at a safe point.',
    },
  ],
  'jg-review': [
    { invocation: 'jg-review', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'heading', text: 'Coverage' },
          { kind: 'text', text: 'Covered: milestone 1, 6 uncommitted files' },
          { kind: 'text', text: 'Not covered: milestones 2 and 3, not built yet' },
          { kind: 'heading', text: 'Findings' },
          {
            kind: 'text',
            text: "1. Blocking: members can list another organization's keys (token.service.ts:42)",
          },
          { kind: 'heading', text: 'Checks run' },
          { kind: 'text', text: 'unit, integration, typecheck: passed' },
          { kind: 'heading', text: 'Verdict' },
          { kind: 'text', text: 'Not ready: milestone 1 of 3' },
        ],
        status: { label: 'Not ready', tone: 'error' },
        title: 'Review of milestone 1',
      },
      speaker: 'agent',
    },
    {
      speaker: 'developer',
      text: 'Fix the finding and review again.',
    },
    {
      speaker: 'agent',
      text: 'Fixed with a regression test. The second review says Ready to commit: milestone 1 of 3.',
    },
  ],
  'jg-push': [
    { invocation: 'jg-push', speaker: 'developer' },
    {
      artifact: {
        lines: [
          {
            kind: 'muted',
            text: '$ git commit -s -S -m "feat(tokens): give tokens an organization owner" -- <6 task files>',
          },
          {
            kind: 'text',
            text: '[feature/org-api-keys 3f8c2e1] feat(tokens): give tokens an organization owner',
          },
          { kind: 'muted', text: '$ git push origin HEAD:refs/heads/feature/org-api-keys' },
          { kind: 'text', text: '3f8c2e1 pushed to origin/feature/org-api-keys' },
        ],
        status: { label: 'Pushed', tone: 'success' },
        title: 'Commit and push',
      },
      speaker: 'agent',
      text: "Committed only this task's files, signed off and signed.",
    },
  ],
  'jg-deliver': [
    {
      invocation: 'jg-deliver main',
      speaker: 'developer',
      text: 'The plan stopped at development. Take it live.',
    },
    {
      artifact: {
        lines: [
          { kind: 'text', text: 'Committed and pushed: yes' },
          { kind: 'text', text: 'Stops: development and main contain 7d03b18' },
          { kind: 'text', text: 'Deployment: the live version matches main' },
          { kind: 'text', text: 'Cleanup: no task branches or worktrees left' },
          { kind: 'heading', text: 'Safe to close: yes' },
        ],
        status: { label: 'Delivered', tone: 'success' },
        title: 'Closing report',
      },
      speaker: 'agent',
    },
  ],
  'jg-review-session': [
    { invocation: 'jg-review-session org-api-keys', speaker: 'developer' },
    {
      artifact: {
        lines: [
          { kind: 'text', text: 'Covered: milestones 1–3, all committed' },
          { kind: 'text', text: 'Not covered: nothing' },
          { kind: 'heading', text: '## Issues' },
          { kind: 'text', text: 'None' },
          { kind: 'heading', text: '## Doubts' },
          {
            kind: 'text',
            text: '1. "e2e passed" has no CI run for 7d03b18. Settle it with gh run list --commit 7d03b18.',
          },
          { kind: 'heading', text: '## Verdict' },
          { kind: 'text', text: "Couldn't confirm everything: milestones 1–3" },
        ],
        status: { label: 'Doubt to settle', tone: 'warning' },
        title: 'Review of the delivered milestones',
      },
      speaker: 'agent',
      text: 'All three milestones match the plan; one claim still needs evidence.',
    },
  ],
};

// jg-execute builds one milestone and stops, so the developer reviews and publishes it
export const SUPERVISED_EXECUTE_EXAMPLE: ITranscriptMessage[] = [
  { invocation: 'jg-execute', speaker: 'developer' },
  {
    artifact: {
      lines: [
        { kind: 'text', text: 'Milestone 1: Organization-owned tokens' },
        { kind: 'text', text: 'Files: 6 changed' },
        { kind: 'text', text: 'Checks: unit, integration, typecheck passed' },
        { kind: 'text', text: 'Status line written to milestones.md' },
        { kind: 'heading', text: 'Next' },
        { kind: 'text', text: 'jg-review, then jg-push, then jg-execute for milestone 2' },
      ],
      status: { label: 'Checks passed', tone: 'success' },
      title: 'Milestone report',
    },
    speaker: 'agent',
  },
];

// jg-execute auto reviews and publishes every remaining milestone in order, then delivers the plan
export const AUTONOMOUS_EXECUTE_EXAMPLE: ITranscriptMessage[] = [
  { invocation: 'jg-execute auto', speaker: 'developer' },
  {
    artifact: {
      lines: [
        { kind: 'heading', text: 'Milestone 2' },
        {
          kind: 'text',
          text: 'checks passed, review found 1 blocking issue, fixed, pushed a41c9e2',
        },
        { kind: 'heading', text: 'Milestone 3' },
        { kind: 'text', text: 'checks passed, review clean, pushed 7d03b18' },
        { kind: 'heading', text: 'Whole plan' },
        { kind: 'text', text: 'review of milestones 1–3: Plan implemented as agreed' },
        { kind: 'heading', text: 'Delivery' },
        { kind: 'text', text: 'merged into development. Safe to close: yes' },
      ],
      status: { label: 'Delivered', tone: 'success' },
      title: 'Run report',
    },
    speaker: 'agent',
    text: 'The plan names development as its last stop, so the run delivered there without asking again.',
  },
];

// what an autonomous run repeats for every milestone
export const AUTONOMOUS_CYCLE = ['Implement', 'Checks', 'Review', 'Fix', 'Push'] as const;

// when an autonomous run stops and hands control back to the developer
export const AUTONOMOUS_STOP_CONDITIONS = [
  'a decision or review finding it should not settle alone',
  'a change to the agreed scope, or a destructive action the plan does not call for',
  'a check that cannot run',
  'the same failure or blocking finding after three fix attempts',
  'a review that ends in Review incomplete, or three rounds that still block',
  'a merge conflict, or a rejected or failed push',
  'changes in scope that nobody can account for',
] as const;
