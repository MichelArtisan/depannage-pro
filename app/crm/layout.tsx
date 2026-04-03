export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-100 font-sans">
        {children}
      </body>
    </html>
  )
}
