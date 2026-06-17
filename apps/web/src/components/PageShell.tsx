type PageShellProps = {
  title: string
  eyebrow: string
  children: React.ReactNode
}

export function PageShell({ title, eyebrow, children }: PageShellProps) {
  return (
    <main className="page-shell">
      <p className="page-shell__eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="page-shell__content">{children}</div>
    </main>
  )
}
