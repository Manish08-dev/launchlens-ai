import { FileText, FlaskConical, GitBranch, Loader2, Presentation, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { MAX_INPUT_LENGTH, MIN_INPUT_LENGTH, MODES, type AuditMode } from '@/lib/audit'
import { cn } from '@/lib/utils'

const MODE_ICONS: Record<AuditMode, LucideIcon> = {
  github: GitBranch,
  resume: FileText,
  pitch: Presentation,
}

interface AuditInputProps {
  mode: AuditMode
  value: string
  isLoading: boolean
  simulateError: boolean
  onModeChange: (mode: AuditMode) => void
  onValueChange: (value: string) => void
  onLoadSample: () => void
  onSubmit: () => void
  onSimulateErrorChange: (value: boolean) => void
}

export function AuditInput({
  mode,
  value,
  isLoading,
  simulateError,
  onModeChange,
  onValueChange,
  onLoadSample,
  onSubmit,
  onSimulateErrorChange,
}: AuditInputProps) {
  const length = value.length
  const tooShort = length > 0 && value.trim().length < MIN_INPUT_LENGTH

  return (
    <section aria-labelledby="audit-input-heading" className="flex flex-col gap-4">
      <h2 id="audit-input-heading" className="sr-only">
        Audit input
      </h2>

      <Tabs value={mode} onValueChange={(next) => onModeChange(next as AuditMode)}>
        <TabsList className="w-full sm:w-fit">
          {(Object.keys(MODES) as AuditMode[]).map((key) => {
            const Icon = MODE_ICONS[key]
            return (
              <TabsTrigger key={key} value={key} className="px-3">
                <Icon aria-hidden="true" />
                {MODES[key].label}
              </TabsTrigger>
            )
          })}
        </TabsList>
      </Tabs>

      <Card className="gap-0 py-0">
        <CardContent className="flex flex-col gap-0 px-0">
          <label htmlFor="audit-text" className="sr-only">
            {MODES[mode].label} content to audit
          </label>
          <Textarea
            id="audit-text"
            value={value}
            maxLength={MAX_INPUT_LENGTH}
            placeholder={MODES[mode].placeholder}
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || event.keyCode === 229) return
              if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                event.preventDefault()
                onSubmit()
              }
            }}
            className="min-h-48 resize-y rounded-none border-0 bg-transparent px-4 py-4 font-mono text-sm leading-relaxed shadow-none focus-visible:ring-0 md:min-h-56 dark:bg-transparent"
          />

          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span
                aria-live="polite"
                className={cn(
                  'font-mono text-xs tabular-nums',
                  tooShort ? 'text-warning' : 'text-muted-foreground',
                )}
              >
                {length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()}
              </span>
              <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                <input
                  type="checkbox"
                  checked={simulateError}
                  onChange={(event) => onSimulateErrorChange(event.target.checked)}
                  className="size-3.5 accent-[var(--danger)]"
                />
                <FlaskConical className="size-3.5" aria-hidden="true" />
                Test error
              </label>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={onLoadSample} disabled={isLoading}>
                <Sparkles aria-hidden="true" />
                Load Sample
              </Button>
              <Button size="sm" onClick={onSubmit} disabled={isLoading} className="min-w-28">
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    Auditing…
                  </>
                ) : (
                  'Run Audit'
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
