import { CircleCheck, OctagonAlert, TriangleAlert } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { AuditResult, ScoreTier } from '@/lib/audit'
import { cn } from '@/lib/utils'

function scoreTone(score: number) {
  if (score >= 75) return { text: 'text-success', stroke: 'stroke-success', badge: 'border-success/30 bg-success/10 text-success' }
  if (score >= 50) return { text: 'text-warning', stroke: 'stroke-warning', badge: 'border-warning/30 bg-warning/10 text-warning' }
  return { text: 'text-danger', stroke: 'stroke-danger', badge: 'border-danger/30 bg-danger/10 text-danger' }
}

function ScoreRing({ score }: { score: number }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const tone = scoreTone(score)

  return (
    <div
      className="relative size-32 shrink-0"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={score}
      aria-label="Overall score"
    >
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="8" className="stroke-muted" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
          className={cn(tone.stroke, 'transition-[stroke-dashoffset] duration-700 ease-out')}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn('font-mono text-3xl font-semibold tabular-nums', tone.text)}>{score}</span>
        <span className="font-mono text-[10px] text-muted-foreground">/ 100</span>
      </div>
    </div>
  )
}

function OverallScoreCard({ score, tier, summary }: { score: number; tier: ScoreTier; summary: string }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <ScoreRing score={score} />
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-muted-foreground">Executive Summary</h3>
            <Badge variant="outline" className={scoreTone(score).badge}>
              {tier}
            </Badge>
          </div>
          <p className="text-pretty leading-relaxed">{summary}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function StrengthsCard({ items }: { items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
          Strengths
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function RedFlagsCard({ items }: { items: AuditResult['redFlags'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <span className="size-1.5 rounded-full bg-danger" aria-hidden="true" />
          Red Flags
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3">
          {items.map((item) => {
            const Icon = item.severity === 'high' ? OctagonAlert : TriangleAlert
            return (
              <li key={item.text} className="flex gap-2.5 text-sm leading-relaxed">
                <Icon
                  className={cn('mt-0.5 size-4 shrink-0', item.severity === 'high' ? 'text-danger' : 'text-warning')}
                  aria-hidden="true"
                />
                <span>
                  <span className="sr-only">{item.severity === 'high' ? 'High severity: ' : 'Medium severity: '}</span>
                  {item.text}
                </span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}

function FixesSection({ fixes }: { fixes: AuditResult['fixes'] }) {
  return (
    <section aria-labelledby="fixes-heading" className="flex flex-col gap-3">
      <h3 id="fixes-heading" className="text-sm font-medium text-muted-foreground">
        Top 3 Actionable Fixes
      </h3>
      <ol className="grid gap-4 md:grid-cols-3">
        {fixes.map((fix, index) => (
          <li key={fix.title}>
            <Card className="h-full">
              <CardHeader>
                <span className="flex size-6 items-center justify-center rounded-md border bg-surface font-mono text-xs">
                  {index + 1}
                </span>
                <CardTitle className="text-pretty text-sm leading-snug">{fix.title}</CardTitle>
                <CardDescription className="sr-only">Priority {index + 1}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2">
                  {fix.steps.map((step) => (
                    <li key={step} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                      {step}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Scorecard({ result }: { result: AuditResult }) {
  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <OverallScoreCard score={result.score} tier={result.tier} summary={result.summary} />
      <div className="grid gap-4 md:grid-cols-2">
        <StrengthsCard items={result.strengths} />
        <RedFlagsCard items={result.redFlags} />
      </div>
      <FixesSection fixes={result.fixes} />
    </div>
  )
}
