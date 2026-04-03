export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{
        margin: 0,
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: '#fff',
      }}>
        {children}
      </body>
    </html>
  )
}
