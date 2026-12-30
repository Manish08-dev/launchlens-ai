import { useState } from 'react'
import { AppHeader } from '@/components/app-header'
import { AuditInput } from '@/components/audit-input'
import { EmptyState, ErrorBanner, ScorecardSkeleton } from '@/components/audit-states'
import { Scorecard } from '@/components/scorecard'
import { useAudit } from '@/hooks/use-audit'
import { MODES, type AuditMode } from '@/lib/audit'
import { readPreviewParams } from '@/lib/preview-state'

const initialPreview = readPreviewParams()

export default function App() {
  const [mode, setMode] = useState<AuditMode>(initialPreview.mode)
  const [input, setInput] = useState(
    initialPreview.state.status === 'idle' ? '' : MODES[initialPreview.mode].sample,
  )
  const [simulateError, setSimulateError] = useState(false)
  const { state, run, reset } = useAudit(initialPreview.state)

  const runAudit = () => run(mode, input, simulateError)

  const loadSample = () => {
    setInput(MODES[mode].sample)
    if (state.status === 'error') reset()
  }

  const changeMode = (next: AuditMode) => {
    setMode(next)
    setInput('')
    reset()
  }

  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-6 md:py-12">
        <AuditInput
          mode={mode}
          value={input}
          isLoading={state.status === 'loading'}
          simulateError={simulateError}
          onModeChange={changeMode}
          onValueChange={setInput}
          onLoadSample={loadSample}
          onSubmit={runAudit}
          onSimulateErrorChange={setSimulateError}
        />

        <section
          aria-label="Audit results"
          aria-live="polite"
          data-testid="audit-results"
          data-state={state.status === 'idle' ? 'empty' : state.status}
          className="flex flex-col gap-4"
        >
          {state.status === 'idle' && <EmptyState onLoadSample={loadSample} />}
          {state.status === 'loading' && <ScorecardSkeleton />}
          {state.status === 'error' && (
            <ErrorBanner message={state.message} onRetry={runAudit} onDismiss={reset} />
          )}
          {state.status === 'success' && <Scorecard result={state.result} />}
        </section>
      </main>
    </div>
  )
}
