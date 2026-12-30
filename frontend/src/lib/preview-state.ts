import type { AuditState } from '@/hooks/use-audit'
import { FORCED_ERROR_MESSAGE, getMockResult, MODES, type AuditMode } from '@/lib/audit'

const PREVIEW_STATUSES = ['idle', 'empty', 'loading', 'error', 'success'] as const

function isAuditMode(value: string | null): value is AuditMode {
  return value !== null && value in MODES
}

/**
 * Reads `?state=empty|loading|error|success` and optional `?mode=github|resume|pitch`
 * so each UI state can be opened directly for manual or automated testing.
 */
export function readPreviewParams(): { mode: AuditMode; state: AuditState } {
  const params = new URLSearchParams(window.location.search)
  const modeParam = params.get('mode')
  const mode: AuditMode = isAuditMode(modeParam) ? modeParam : 'github'
  const status = params.get('state') as (typeof PREVIEW_STATUSES)[number] | null

  switch (status) {
    case 'loading':
      return { mode, state: { status: 'loading' } }
    case 'error':
      return { mode, state: { status: 'error', message: FORCED_ERROR_MESSAGE } }
    case 'success':
      return { mode, state: { status: 'success', result: getMockResult(mode) } }
    default:
      return { mode, state: { status: 'idle' } }
  }
}
