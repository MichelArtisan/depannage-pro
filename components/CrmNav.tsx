'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

const links = [
  { href: '/crm/dashboard', label: 'Dashboard', icon: '▣' },
  { href: '/crm/visitors', label: 'Visiteurs', icon: '👥' },
  { href: '/crm/clicks', label: 'Clics', icon: '⚡' },
  { href: '/crm/carte', label: 'Carte', icon: '🗺️' },
]

export default function CrmNav() {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/crm/logout', { method: 'POST' })
    router.push('/crm')
  }

  return (
    <aside style={{
      width: '220px',
      flexShrink: 0,
      background: 'rgba(255,255,255,0.02)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 12px',
      gap: '4px',
    }}>
      {/* Logo */}
      <div style={{ padding: '8px 12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '32px', height: '32px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: '9px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '15px',
          boxShadow: '0 0 16px rgba(99,102,241,0.3)',
        }}>⚡</div>
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '13px', lineHeight: 1.2 }}>Dépannage Pro</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '10px' }}>CRM Admin</div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
        {links.map(link => {
          const active = pathname === link.href
          return (
            <Link key={link.href} href={link.href} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 12px',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: active ? 600 : 400,
              color: active ? '#fff' : 'rgba(255,255,255,0.45)',
              background: active ? 'rgba(99,102,241,0.2)' : 'transparent',
              border: active ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
              transition: 'all 0.15s',
            }}>
              <span style={{ fontSize: '15px' }}>{link.icon}</span>
              {link.label}
              {active && <span style={{
                marginLeft: 'auto', width: '6px', height: '6px',
                borderRadius: '50%', background: '#6366f1',
              }} />}
            </Link>
          )
        })}
      </div>

      {/* Déconnexion */}
      <button onClick={logout} style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '10px 12px',
        borderRadius: '10px',
        background: 'transparent',
        border: '1px solid rgba(255,255,255,0.06)',
        color: 'rgba(255,255,255,0.3)',
        fontSize: '13px',
        cursor: 'pointer',
        transition: 'all 0.15s',
        width: '100%',
        textAlign: 'left',
      }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f87171'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(239,68,68,0.2)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.3)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.06)' }}
      >
        <span>↩</span> Déconnexion
      </button>
    </aside>
  )
}
