// public resource identifiers supported by the static content layer.
export const RESOURCE_IDS = {
  AgentsFoundation: 'agents-foundation',
  RefinementPrompt: 'refinement-prompt',
} as const;

export type IResourceId = (typeof RESOURCE_IDS)[keyof typeof RESOURCE_IDS];

// resource metadata is centralized so rendered and raw surfaces share one version contract.
export const RESOURCE_CONFIG = {
  [RESOURCE_IDS.AgentsFoundation]: {
    fileName: 'AGENTS.md',
    publishedAt: '2026-10-15',
    rawPath: '/AGENTS.md',
    updatedAt: '2026-10-15',
    version: '1.1.0',
  },
  [RESOURCE_IDS.RefinementPrompt]: {
    fileName: 'refine.txt',
    publishedAt: '2026-10-15',
    rawPath: '/refine.txt',
    updatedAt: '2026-10-15',
    version: '1.1.0',
  },
} as const satisfies Record<
  IResourceId,
  {
    fileName: string;
    publishedAt: string;
    rawPath: string;
    updatedAt: string;
    version: string;
  }
>;

// canonical metadata and public navigation for every generated page.
export const SITE_CONFIG = {
  author: {
    name: 'Jesus Graterol',
    url: 'https://jesusgraterol.dev/',
  },
  defaultDescription:
    'Plan, challenge, build, and review production software with coding agents while developers retain acceptance and publication authority.',
  language: 'en',
  license: 'MIT',
  // live moldea destinations; moldea.ai itself is under construction, so it is not linked yet
  moldea: {
    githubUrl: 'https://github.com/moldea-ai',
    packagesUrl: 'https://packages.moldea.ai/',
    skillUrl: 'https://skill.moldea.ai/',
  },
  name: 'Agentic Coding',
  navigation: [
    { href: '/', label: 'Agentic Coding' },
    { href: '/start/', label: 'Start' },
    { href: '/workflow/', label: 'Workflow' },
    { href: '/refine/', label: 'Refine' },
    { href: '/cookbook/', label: 'Cookbook' },
  ],
  openGraph: {
    height: 630,
    image: '/og/agentic-coding.png',
    imageAlt: 'Agentic Coding: engineering with coding agents',
    imageType: 'image/png',
    locale: 'en_US',
    width: 1200,
  },
  repositoryUrl: 'https://github.com/jesusgraterol/agenticcoding',
  // the key the visitor's theme preference is stored under, unchanged so saved themes carry over
  storageKeys: {
    theme: 'agentic-coding-theme',
  },
  // companion skill collection that runs the workflow; its site owns the full skill instructions
  skills: {
    installCommand: 'npx skills add jesusgraterol/jg-skills --skill "*" -y',
    name: 'jg-skills',
    url: 'https://jg-skills.jesusgraterol.dev/',
    verificationNote:
      'Explicit-only invocation and implicit loading are verified with Claude Code and Codex.',
  },
  themeColors: {
    dark: '#1e2939',
    light: '#fefdfb',
  },
  url: 'https://agenticcoding.jesusgraterol.dev',
} as const;

// workflow stages in display order, with the summary shown beside each stage
export const WORKFLOW_STAGES = {
  plan: { label: 'Plan', summary: 'Agree on what to build before any code changes.' },
  build: { label: 'Build', summary: 'Turn the approved plan into verified code.' },
  ship: { label: 'Ship', summary: 'Check the finished change, then publish it.' },
} as const;

export type IWorkflowStage = keyof typeof WORKFLOW_STAGES;

// when a workflow step is not part of every change
export type IWorkflowStepMarker = 'optional' | 'when-needed';

// visible labels for steps that are not part of every change
export const WORKFLOW_STEP_MARKER_LABELS = {
  optional: 'Optional',
  'when-needed': 'When needed',
} as const satisfies Record<IWorkflowStepMarker, string>;

// one jg skill as presented by this site; jg-skills owns its full instructions
export interface ISkillSummary {
  mayChange: string;
  purpose: string;
  skill: string;
}

// one step of the workflow walkthrough
export interface IWorkflowStep extends ISkillSummary {
  marker: IWorkflowStepMarker | undefined;
  stage: IWorkflowStage;
}

/*
 * The workflow steps in order. Purposes and "may change" summaries follow each skill's page on
 * jg-skills; update them whenever jg-skills adds, removes, or renames a skill or changes what one
 * may change.
 */
export const WORKFLOW_STEPS = [
  {
    marker: 'optional',
    mayChange: 'Nothing.',
    purpose: 'Thinks an idea through with you and recommends a direction before planning.',
    skill: 'jg-brainstorm',
    stage: 'plan',
  },
  {
    marker: undefined,
    mayChange: 'Writes plan.md under jg-plans/ and removes a stale milestones.md.',
    purpose:
      'Settles your decisions with you, then creates or revises an implementation-ready plan.',
    skill: 'jg-plan',
    stage: 'plan',
  },
  {
    marker: 'optional',
    mayChange: 'Nothing.',
    purpose: 'Challenges a plan before approval and surfaces material risks, gaps, and decisions.',
    skill: 'jg-challenge-plan',
    stage: 'plan',
  },
  {
    marker: 'optional',
    mayChange: 'Nothing.',
    purpose:
      'Reads another Claude Code or Codex session and challenges its direction, plan, and milestones.',
    skill: 'jg-challenge-session',
    stage: 'plan',
  },
  {
    marker: 'optional',
    mayChange: 'Writes or removes milestones.md next to the plan.',
    purpose:
      'Splits a plan into ordered, reviewable milestones when it has real implementation boundaries.',
    skill: 'jg-breakdown',
    stage: 'plan',
  },
  {
    marker: undefined,
    mayChange:
      "Code, and the progress in plan.md and milestones.md. In autonomous mode it also commits and pushes each milestone's files and the fixes from its final review of the whole plan, then delivers the finished task.",
    purpose: 'Builds an agreed task, a plan, or its milestones; supervised by default, or auto.',
    skill: 'jg-execute',
    stage: 'build',
  },
  {
    marker: 'when-needed',
    mayChange:
      'Temporary logging it removes. Once you choose a direct fix, code and a regression test. Never commits.',
    purpose:
      'Reproduces a bug and finds its cause. You then choose a plan or a direct fix with a regression test that fails first.',
    skill: 'jg-debug',
    stage: 'build',
  },
  {
    marker: 'when-needed',
    mayChange:
      'Nothing while it diagnoses. If you ask for a contained fix, it makes that change through supervised jg-execute, without committing.',
    purpose: 'Finds out what went wrong in another session and recommends a plan or a direct fix.',
    skill: 'jg-debug-session',
    stage: 'build',
  },
  {
    marker: 'when-needed',
    mayChange: 'Nothing.',
    purpose:
      'Stops at the nearest safe point, reports where things stand, and waits until you continue.',
    skill: 'jg-pause',
    stage: 'build',
  },
  {
    marker: undefined,
    mayChange: "No files. With a target branch, it may refresh that branch's remote-tracking ref.",
    purpose:
      'Reviews everything built for a plan or task, committed or not, or a branch against a target, and says what it covered.',
    skill: 'jg-review',
    stage: 'ship',
  },
  {
    marker: undefined,
    mayChange:
      "Stages and commits the task's files, or every change when there is no task, and pushes the current branch.",
    purpose:
      "Commits the current task's files, signed when signing is set up, and pushes the branch.",
    skill: 'jg-push',
    stage: 'ship',
  },
  {
    marker: undefined,
    mayChange:
      "Commits, pushes, merges, and deploys the task as far as you agreed, removes the task's own branches and worktrees, and marks the plan delivered.",
    purpose:
      'Takes finished work to where you agreed it should go, checks the result, and says whether the task is safe to close.',
    skill: 'jg-deliver',
    stage: 'ship',
  },
  {
    marker: 'optional',
    mayChange: 'Nothing.',
    purpose: 'Reviews what another session built against its plan, milestones, and your decisions.',
    skill: 'jg-review-session',
    stage: 'ship',
  },
] as const satisfies readonly IWorkflowStep[];

export type IWorkflowSkill = (typeof WORKFLOW_STEPS)[number]['skill'];

// skills that support the workflow without being one of its steps
export const SUPPORTING_SKILLS = [
  {
    mayChange:
      'Nothing until you pick; then runs that command. Irreversible ones ask again; sudo ones are printed.',
    purpose:
      'Turns a task into a few checked shell commands for your machine and explains each one.',
    skill: 'jg-command',
  },
  {
    mayChange: 'Nothing.',
    purpose: 'Assesses feedback independently and recommends what to adopt, reject, or adjust.',
    skill: 'jg-feedback',
  },
  {
    mayChange: 'Nothing.',
    purpose: 'Finds a named Codex or Claude Code session and answers questions about it.',
    skill: 'jg-session',
  },
] as const satisfies readonly ISkillSummary[];

// the outcomes a developer chooses after reviewing the evidence
export const REVIEW_OUTCOMES = [
  { label: 'Correct', text: 'Fix the defect or weak proof, then review the new state.' },
  { label: 'Continue', text: 'Authorize the next milestone.' },
  { label: 'Complete', text: 'Accept the change; nothing is left to build.' },
] as const;

// publication dates of the workflow page
export const WORKFLOW_PAGE_DATES = {
  publishedAt: '2026-10-15',
  updatedAt: '2026-12-23',
} as const;
