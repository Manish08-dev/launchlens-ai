import { CircleAlert, RotateCcw, ScanSearch, X } from 'lucide-react'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function EmptyState({ onLoadSample }: { onLoadSample: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-16 text-center">
      <div className="flex size-10 items-center justify-center rounded-lg border bg-surface">
        <ScanSearch className="size-5 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">No audit yet</p>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          Paste your content above and hit Run Audit. Not sure what to try? Load a sample to see a full
          scorecard.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onLoadSample}>
        Load Sample
      </Button>
    </div>
  )
}

export function ErrorBanner({
  message,
  onRetry,
  onDismiss,
}: {
  message: string
  onRetry: () => void
  onDismiss: () => void
}) {
  return (
    <Alert variant="destructive" className="border-danger/30 bg-danger/5 px-4 py-3">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Audit failed</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
      <AlertAction className="flex items-center gap-1">
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RotateCcw aria-hidden="true" />
          Try Again
        </Button>
        <Button variant="ghost" size="icon-sm" onClick={onDismiss} aria-label="Dismiss error">
          <X aria-hidden="true" />
        </Button>
      </AlertAction>
    </Alert>
  )
}

function SkeletonListCard({ rows }: { rows: number }) {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-4 w-28" />
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex items-center gap-2">
            <Skeleton className="size-4 rounded-full" />
            <Skeleton className="h-3.5 flex-1" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function ScorecardSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Running audit">
      <Card>
        <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Skeleton className="size-28 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-5/6" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <SkeletonListCard rows={3} />
        <SkeletonListCard rows={4} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <Card key={index}>
            <CardContent className="flex flex-col gap-3">
              <Skeleton className="size-6 rounded-md" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-4/5" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
