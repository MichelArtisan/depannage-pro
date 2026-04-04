'use client'

import { useEffect, useState } from 'react'

function DoorScene() {
  return (
    <>
      <style>{`
        @keyframes door-left {
          0%   { transform: perspective(1000px) rotateY(0deg); }
          100% { transform: perspective(1000px) rotateY(-88deg); }
        }
        @keyframes door-right {
          0%   { transform: perspective(1000px) rotateY(0deg); }
          100% { transform: perspective(1000px) rotateY(88deg); }
        }
        @keyframes keyhole-glow {
          0%,100% { box-shadow: 0 0 8px 2px #FFD70088; }
          50%      { box-shadow: 0 0 22px 8px #FFD700cc; }
        }
        @keyframes light-burst {
          0%   { opacity: 0; transform: scale(0.5); }
          60%  { opacity: 0.35; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(2); }
        }
      `}</style>

      {/* Lumière derrière la porte */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, #fff8e1 0%, #f59e0b44 40%, transparent 70%)',
        animation: 'light-burst 2s 0.4s ease-out forwards',
        opacity: 0,
      }} />

      {/* Cadre de porte */}
      <div style={{
        position: 'relative', width: 260, height: 340,
        border: '6px solid #5a3010',
        boxShadow: '0 0 60px #0008',
        display: 'flex',
        background: '#1a0a00',
      }}>
        {/* Panneau gauche */}
        <div style={{
          width: '50%', height: '100%',
          background: 'linear-gradient(135deg,#8B4513 0%,#6b3410 50%,#5a2d0c 100%)',
          transformOrigin: 'left center',
          animation: 'door-left 1.3s 0.3s cubic-bezier(0.4,0,0.2,1) forwards',
          borderRight: '3px solid #3d1a06',
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-end', justifyContent: 'center',
          paddingRight: 10,
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Moulures */}
          <div style={{ position:'absolute', inset:10, border:'2px solid #6b3410', pointerEvents:'none' }} />
          <div style={{ position:'absolute', inset:20, top:15, bottom:'55%', border:'1px solid #7a3d18', pointerEvents:'none' }} />
          <div style={{ position:'absolute', inset:20, top:'48%', bottom:15, border:'1px solid #7a3d18', pointerEvents:'none' }} />
          {/* Poignée */}
          <div style={{
            width: 10, height: 28, borderRadius: 5,
            background: 'linear-gradient(#FFD700,#b8860b)',
            boxShadow: '0 0 8px #FFD70099',
            animation: 'keyhole-glow 1s infinite',
          }} />
        </div>

        {/* Panneau droit */}
        <div style={{
          width: '50%', height: '100%',
          background: 'linear-gradient(225deg,#8B4513 0%,#6b3410 50%,#5a2d0c 100%)',
          transformOrigin: 'right center',
          animation: 'door-right 1.3s 0.3s cubic-bezier(0.4,0,0.2,1) forwards',
          borderLeft: '3px solid #3d1a06',
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-start', justifyContent: 'center',
          paddingLeft: 10,
          position: 'relative',
          zIndex: 2,
        }}>
          <div style={{ position:'absolute', inset:10, border:'2px solid #6b3410', pointerEvents:'none' }} />
          <div style={{ position:'absolute', inset:20, top:15, bottom:'55%', border:'1px solid #7a3d18', pointerEvents:'none' }} />
          <div style={{ position:'absolute', inset:20, top:'48%', bottom:15, border:'1px solid #7a3d18', pointerEvents:'none' }} />
          {/* Trou de serrure */}
          <div style={{
            width: 12, height: 12, borderRadius: '50%',
            background: '#1a0a00',
            border: '2px solid #FFD700',
            boxShadow: '0 0 10px #FFD700aa',
            animation: 'keyhole-glow 1s infinite',
          }} />
        </div>
      </div>

      <p style={{ marginTop: 28, color: '#FFD700', fontWeight: 900, fontSize: 13, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.8 }}>
        Ouverture en cours…
      </p>
    </>
  )
}

function WaterScene() {
  return (
    <>
      <style>{`
        @keyframes drop1 { 0%{transform:translateY(-10px);opacity:0} 15%{opacity:1} 100%{transform:translateY(260px);opacity:0} }
        @keyframes drop2 { 0%{transform:translateY(-10px);opacity:0} 20%{opacity:1} 100%{transform:translateY(220px);opacity:0} }
        @keyframes drop3 { 0%{transform:translateY(-10px);opacity:0} 10%{opacity:1} 100%{transform:translateY(280px);opacity:0} }
        @keyframes wave-rise {
          0%   { transform: translateY(100%); opacity:0.7; }
          100% { transform: translateY(-10%); opacity:1; }
        }
        @keyframes ripple {
          0%   { transform:scale(0); opacity:0.6; }
          100% { transform:scale(3); opacity:0; }
        }
        @keyframes faucet-drip {
          0%,45%  { transform:scaleY(0); opacity:0; }
          55%     { transform:scaleY(1); opacity:1; }
          100%    { transform:scaleY(1); opacity:1; }
        }
      `}</style>

      {/* Robinet SVG */}
      <svg width="90" height="80" viewBox="0 0 90 80" style={{ marginBottom: -4, zIndex: 2, position:'relative' }}>
        <rect x="30" y="5" width="30" height="12" rx="4" fill="#64b5f6" />
        <rect x="38" y="17" width="14" height="20" rx="3" fill="#42a5f5" />
        <rect x="10" y="20" width="30" height="10" rx="3" fill="#90caf9" />
        <rect x="10" y="18" width="10" height="14" rx="2" fill="#64b5f6" />
        <circle cx="15" cy="18" r="5" fill="#42a5f5" stroke="#90caf9" strokeWidth="1.5"/>
        <rect x="43" y="37" width="4" height="14" rx="2" fill="#29b6f6"
          style={{ transformOrigin:'43px 37px', animation:'faucet-drip 0.8s 0.2s ease forwards', transform:'scaleY(0)', opacity:0 }} />
      </svg>

      {/* Gouttes */}
      {[
        { x: 44, delay: '0.9s', dur: '0.9s', anim: 'drop1', w: 5, h: 10 },
        { x: 47, delay: '1.1s', dur: '0.8s', anim: 'drop2', w: 4, h: 8 },
        { x: 41, delay: '1.3s', dur: '1.0s', anim: 'drop3', w: 3, h: 7 },
        { x: 45, delay: '1.0s', dur: '1.1s', anim: 'drop1', w: 6, h: 12 },
      ].map((d, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `calc(50% + ${d.x - 45}px)`,
          top: 140,
          width: d.w, height: d.h,
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          background: 'linear-gradient(180deg,#81d4fa,#0288d1)',
          animation: `${d.anim} ${d.dur} ${d.delay} ease-in infinite`,
          opacity: 0,
        }} />
      ))}

      {/* Vague qui monte */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
        background: 'linear-gradient(180deg, #0288d166 0%, #01579b99 100%)',
        animation: 'wave-rise 1.2s 0.6s cubic-bezier(0.4,0,0.2,1) forwards',
        transform: 'translateY(100%)',
        borderRadius: '60% 60% 0 0 / 20% 20% 0 0',
        zIndex: 1,
      }} />

      {/* Ondulations */}
      {[0, 0.3, 0.6].map((d, i) => (
        <div key={i} style={{
          position: 'absolute', bottom: '20%', left: '50%',
          width: 60, height: 60, marginLeft: -30,
          borderRadius: '50%',
          border: '2px solid #81d4fa66',
          animation: `ripple 1.2s ${0.8 + d}s ease-out infinite`,
          zIndex: 2,
        }} />
      ))}

      <p style={{ marginTop: 220, color: '#81d4fa', fontWeight: 900, fontSize: 13, letterSpacing: '0.3em', textTransform: 'uppercase', zIndex: 3, position:'relative' }}>
        Intervention en cours…
      </p>
    </>
  )
}

function LightScene() {
  return (
    <>
      <style>{`
        @keyframes switch-click {
          0%,30% { transform:translateY(0); }
          50%     { transform:translateY(8px); }
          70%,100%{ transform:translateY(8px); }
        }
        @keyframes flash {
          0%,35% { opacity:0; }
          50%     { opacity:1; }
          100%    { opacity:0.15; }
        }
        @keyframes bulb-on {
          0%,35%  { filter:brightness(0.2) drop-shadow(0 0 0px #fff); }
          55%,100%{ filter:brightness(1.2) drop-shadow(0 0 20px #ffe082) drop-shadow(0 0 40px #ffb300); }
        }
        @keyframes rays {
          0%,35%  { opacity:0; transform:scale(0.3); }
          60%,100%{ opacity:1; transform:scale(1); }
        }
        @keyframes bg-light {
          0%,35%  { background: #0a0a0a; }
          55%,100%{ background: #1a1200; }
        }
      `}</style>

      {/* Flash blanc */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'white',
        animation: 'flash 2s 0s ease forwards',
        opacity: 0,
        zIndex: 10,
        pointerEvents: 'none',
      }} />

      {/* Ampoule */}
      <div style={{ position: 'relative', zIndex: 3, display:'flex', flexDirection:'column', alignItems:'center' }}>
        {/* Rayons */}
        <svg width="160" height="160" viewBox="0 0 160 160" style={{ position:'absolute', top:-60, left:-60, animation:'rays 0.5s 0.7s ease forwards', opacity:0 }}>
          {[0,30,60,90,120,150,210,240,270,300,330].map((angle, i) => (
            <line key={i}
              x1="80" y1="80"
              x2={80 + Math.cos(angle * Math.PI/180) * 70}
              y2={80 + Math.sin(angle * Math.PI/180) * 70}
              stroke="#FFE082" strokeWidth="2" strokeLinecap="round" opacity="0.7"
            />
          ))}
        </svg>

        {/* SVG ampoule */}
        <svg width="80" height="100" viewBox="0 0 80 100" style={{ animation:'bulb-on 0.5s 0.7s ease forwards' }}>
          <ellipse cx="40" cy="38" rx="26" ry="28" fill="#fff9c4" stroke="#FFE082" strokeWidth="2"/>
          <path d="M28,62 Q28,72 32,74 L48,74 Q52,72 52,62 Z" fill="#ffe082"/>
          <rect x="30" y="74" width="20" height="5" rx="2" fill="#bdbdbd"/>
          <rect x="30" y="79" width="20" height="5" rx="2" fill="#9e9e9e"/>
          <line x1="36" y1="30" x2="36" y2="50" stroke="#fff" strokeWidth="1.5" opacity="0.5"/>
          <line x1="44" y1="28" x2="44" y2="48" stroke="#fff" strokeWidth="1.5" opacity="0.5"/>
        </svg>

        {/* Interrupteur */}
        <div style={{
          marginTop: 30,
          width: 50, height: 80,
          background: '#e0e0e0',
          borderRadius: 8,
          border: '3px solid #bdbdbd',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'flex-start',
          padding: 8,
          boxShadow: '0 4px 20px #0006',
        }}>
          <div style={{
            width: 28, height: 36,
            background: 'linear-gradient(180deg,#fff 0%,#e0e0e0 100%)',
            borderRadius: 4,
            border: '2px solid #9e9e9e',
            animation: 'switch-click 2s 0.4s ease forwards',
            boxShadow: '0 2px 6px #0003',
          }} />
        </div>
      </div>

      <p style={{ marginTop: 24, color: '#FFE082', fontWeight: 900, fontSize: 13, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.9, zIndex: 3, position:'relative' }}>
        Mise sous tension…
      </p>
    </>
  )
}

export default function IntroAnimation({ service }: { service: string }) {
  const [phase, setPhase] = useState<'show' | 'out' | 'done'>('show')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('out'), 1000)
    const t2 = setTimeout(() => setPhase('done'), 1500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (phase === 'done') return null

  const bg =
    service === 'plombier'    ? '#011627' :
    service === 'electricien' ? '#0a0a0a' :
                                '#1a0a00'

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: bg,
      opacity: phase === 'out' ? 0 : 1,
      transition: 'opacity 0.8s ease',
      pointerEvents: phase === 'out' ? 'none' : 'all',
    }}>
      {service === 'serrurier'    && <DoorScene />}
      {service === 'plombier'     && <WaterScene />}
      {service === 'electricien'  && <LightScene />}
    </div>
  )
}
