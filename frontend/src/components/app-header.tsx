import { ScanSearch } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function AppHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-md border bg-surface">
            <ScanSearch className="size-4" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight">LaunchLens AI</span>
              <Badge variant="outline" className="font-mono text-[10px] text-muted-foreground">
                v0.1
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">Brutally honest audits for builders.</p>
          </div>
        </div>
      </div>
    </header>
  )
}
