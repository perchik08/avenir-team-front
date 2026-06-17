import { PageShell } from '@/components/PageShell'

export default function NotFound() {
  return (
    <PageShell title="Page not found" eyebrow="404">
      <p>The requested page does not exist.</p>
    </PageShell>
  )
}
