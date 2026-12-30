export type AuditMode = 'github' | 'resume' | 'pitch'

export type ScoreTier = 'Launch-ready' | 'Promising' | 'Needs work' | 'Not ready'

export interface ActionableFix {
  title: string
  steps: string[]
}

export interface AuditResult {
  score: number
  tier: ScoreTier
  summary: string
  strengths: string[]
  redFlags: { text: string; severity: 'high' | 'medium' }[]
  fixes: [ActionableFix, ActionableFix, ActionableFix]
}

export const MIN_INPUT_LENGTH = 20
export const MAX_INPUT_LENGTH = 8000
export const SIMULATED_DELAY_MS = 1200

export interface ModeConfig {
  label: string
  placeholder: string
  sample: string
}

export const MODES: Record<AuditMode, ModeConfig> = {
  github: {
    label: 'GitHub Repo',
    placeholder:
      'Paste a repo URL plus its README, or describe the stack, structure, and test setup…',
    sample: `https://github.com/acme/queuekit

# QueueKit
A lightweight job queue for Node.js backed by Postgres.

## Features
- SKIP LOCKED based workers
- Retries with exponential backoff
- Cron-style scheduling

## Install
npm install queuekit

Tests: 14 unit tests (jest). No CI configured. Last commit 3 weeks ago.
License: none. 2 open issues about duplicate job execution.`,
  },
  resume: {
    label: 'Resume',
    placeholder: 'Paste your resume as plain text — experience, projects, skills…',
    sample: `Jordan Lee — Full-Stack Engineer
jordan@example.com · github.com/jlee

EXPERIENCE
Software Engineer, Brightpath (2022–Present)
- Worked on the checkout page
- Helped migrate services to TypeScript
- Responsible for various bug fixes

Intern, DataNest (Summer 2021)
- Built internal dashboards with React

SKILLS
JavaScript, TypeScript, React, Node, Python, Java, C++, Go, Rust, AWS, GCP, Azure, Docker, Kubernetes, Figma`,
  },
  pitch: {
    label: 'Startup Pitch',
    placeholder: 'Paste your pitch: problem, solution, market, traction, and the ask…',
    sample: `Ledgerly — AI bookkeeping for freelancers

Problem: Freelancers spend 5+ hours a month reconciling expenses.
Solution: Connect your bank, and Ledgerly auto-categorizes transactions and drafts quarterly tax estimates.
Market: 70M freelancers in the US — a $50B opportunity.
Traction: 1,200 waitlist signups, 40 beta users, 3 paying.
Competition: QuickBooks is too complex for freelancers.
Ask: Raising $2M seed at a $12M cap.`,
  },
}

const MOCK_RESULTS: Record<AuditMode, AuditResult> = {
  github: {
    score: 58,
    tier: 'Needs work',
    summary:
      'A useful core idea with a credible Postgres-native design, but the repo is not trustworthy yet. Missing CI, no license, and an open duplicate-execution bug undercut the one thing a job queue must guarantee.',
    strengths: [
      'SKIP LOCKED worker design is the right primitive for Postgres-backed queues',
      'README states the value proposition in a single line',
      'Retry with exponential backoff is built in rather than left to users',
    ],
    redFlags: [
      { text: 'No license — companies legally cannot adopt this code', severity: 'high' },
      { text: 'Open issues report duplicate job execution, a correctness failure', severity: 'high' },
      { text: 'No CI pipeline; 14 tests do not cover concurrency paths', severity: 'medium' },
      { text: 'No usage example or API reference beyond the install line', severity: 'medium' },
    ],
    fixes: [
      {
        title: 'Fix and prove exactly-once claiming',
        steps: [
          'Reproduce the duplicate-execution issue with a multi-worker integration test',
          'Wrap claim + status update in a single transaction',
          'Reference the regression test in the issue before closing it',
        ],
      },
      {
        title: 'Add a license and CI',
        steps: [
          'Add an MIT or Apache-2.0 LICENSE file',
          'Run tests against a real Postgres service in GitHub Actions',
          'Add a build status badge to the README',
        ],
      },
      {
        title: 'Ship a 30-second quickstart',
        steps: [
          'Show enqueue, process, and schedule in one copy-pasteable snippet',
          'Document retry and failure semantics explicitly',
        ],
      },
    ],
  },
  resume: {
    score: 44,
    tier: 'Not ready',
    summary:
      'This resume lists duties, not outcomes. A recruiter scanning for 6 seconds sees vague bullets and a skills list so long it signals breadth without depth. Nothing proves you shipped something that mattered.',
    strengths: [
      'Clear, conventional structure that parses cleanly in ATS systems',
      'Relevant TypeScript migration experience at a current employer',
      'GitHub link present for reviewers who want to dig deeper',
    ],
    redFlags: [
      { text: 'Zero quantified results — no metrics, scale, or impact', severity: 'high' },
      { text: 'Passive phrasing: "worked on", "helped", "responsible for"', severity: 'high' },
      { text: '15+ skills listed with no evidence of proficiency', severity: 'medium' },
      { text: 'No projects section to compensate for a short history', severity: 'medium' },
    ],
    fixes: [
      {
        title: 'Rewrite every bullet as an outcome',
        steps: [
          'Use the format: Built X, which improved Y by Z',
          'Example: "Rebuilt checkout flow, cutting drop-off by 18%"',
        ],
      },
      {
        title: 'Cut the skills list to what you can defend',
        steps: [
          'Keep 6–8 skills you used in production',
          'Group them as Languages, Frameworks, and Infrastructure',
        ],
      },
      {
        title: 'Add two strong projects',
        steps: [
          'Pick projects with live links or real users',
          'State the problem, your stack, and one measurable result for each',
        ],
      },
    ],
  },
  pitch: {
    score: 71,
    tier: 'Promising',
    summary:
      'A sharp, well-scoped problem with early real-world pull. The market sizing is top-down hand-waving and the competitive section dismisses incumbents too easily, which invites investor skepticism before traction can speak.',
    strengths: [
      'Specific, painful problem with a quantified time cost',
      'Real paying users at the beta stage, not just a waitlist',
      'Clear, concrete ask with round size and terms',
    ],
    redFlags: [
      { text: '$50B market is top-down; no bottom-up SAM calculation', severity: 'high' },
      { text: 'Only 3 of 40 beta users pay — conversion story is unclear', severity: 'medium' },
      { text: 'Competition ignores Keeper, Found, and other freelancer-focused tools', severity: 'medium' },
    ],
    fixes: [
      {
        title: 'Build a bottom-up market size',
        steps: [
          'Multiply reachable freelancers by realistic ARPU',
          'Show the wedge segment you will win first',
        ],
      },
      {
        title: 'Reframe traction around retention',
        steps: [
          'Report weekly active usage among the 40 beta users',
          'Explain what is blocking conversion and the plan to fix it',
        ],
      },
      {
        title: 'Map real competitors honestly',
        steps: [
          'Name direct freelancer-focused competitors',
          'State one defensible advantage they cannot easily copy',
        ],
      },
    ],
  },
}

export class AuditError extends Error {}

export const FORCED_ERROR_MESSAGE = 'The audit service returned an unexpected error. Please try again.'

export function getMockResult(mode: AuditMode): AuditResult {
  return MOCK_RESULTS[mode]
}

export function runMockAudit(
  mode: AuditMode,
  input: string,
  options: { forceError?: boolean; signal?: AbortSignal } = {},
): Promise<AuditResult> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (options.forceError) {
        reject(new AuditError(FORCED_ERROR_MESSAGE))
        return
      }
      if (input.trim().length < MIN_INPUT_LENGTH) {
        reject(
          new AuditError(
            `Input is too short to audit. Add at least ${MIN_INPUT_LENGTH} characters of real content.`,
          ),
        )
        return
      }
      resolve(MOCK_RESULTS[mode])
    }, SIMULATED_DELAY_MS)

    options.signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
