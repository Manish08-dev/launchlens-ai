import { useCallback, useRef, useState } from 'react'
import { AuditError, MIN_INPUT_LENGTH, runMockAudit, type AuditMode, type AuditResult } from '@/lib/audit'

export type AuditState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; result: AuditResult }

export function useAudit(initialState: AuditState = { status: 'idle' }) {
  const [state, setState] = useState<AuditState>(initialState)
  const controllerRef = useRef<AbortController | null>(null)

  const run = useCallback(async (mode: AuditMode, input: string, forceError = false) => {
    controllerRef.current?.abort()

    if (!forceError && input.trim().length < MIN_INPUT_LENGTH) {
      setState({
        status: 'error',
        message: `Input is too short to audit. Add at least ${MIN_INPUT_LENGTH} characters, or load a sample.`,
      })
      return
    }

    const controller = new AbortController()
    controllerRef.current = controller
    setState({ status: 'loading' })

    try {
      const result = await runMockAudit(mode, input, { forceError, signal: controller.signal })
      setState({ status: 'success', result })
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setState({
        status: 'error',
        message: error instanceof AuditError ? error.message : 'Something went wrong. Please try again.',
      })
    }
  }, [])

  const reset = useCallback(() => {
    controllerRef.current?.abort()
    setState({ status: 'idle' })
  }, [])

  return { state, run, reset }
}
