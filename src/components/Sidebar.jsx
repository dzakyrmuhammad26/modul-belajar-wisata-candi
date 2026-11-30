import { useState } from 'react'

export default function Sidebar({
  activeDocId,
  onSelectDoc,
  isOpen,
  onClose,
  modules = []
}) {
  const [openSections, setOpenSections] = useState({
    wisataCandi: true,
    panduan: true
  })

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose}></div>}

      <aside className={`docs-sidebar-left ${isOpen ? 'open' : ''}`}>
        {/* Stack Badge */}
        <div className="docs-sidebar-select">
          <span>Flutter • Dart</span>
          <span style={{
            fontSize: '0.7rem',
            padding: '2px 7px',
            borderRadius: '999px',
            backgroundColor: 'rgba(16, 185, 129, 0.14)',
            color: '#34d399',
            fontWeight: 600
          }}>
            Wisata Candi
          </span>
        </div>

        {/* 1. PENGENALAN */}
        <div className="docs-sidebar-section-title">PENGENALAN</div>
        <button
          className={`docs-sidebar-link ${activeDocId === 'introduction' ? 'active' : ''}`}
          onClick={() => { onSelectDoc('introduction'); onClose(); }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>Peta Proyek (Overview)</span>
          </div>
        </button>

        {/* 2. MODUL PRAKTIKUM */}
        <div className="docs-sidebar-section-title">
          MODUL PRAKTIKUM ({modules.length})
        </div>
        <button
          className="docs-sidebar-link"
          onClick={() => toggleSection('wisataCandi')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
              <path d="M12 18h.01" />
            </svg>
            <span>Proyek Wisata Candi</span>
          </div>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              color: '#64748b',
              transform: openSections.wisataCandi ? 'rotate(90deg)' : 'none',
              transition: 'transform 0.15s ease'
            }}
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {openSections.wisataCandi && (
          <div style={{ paddingLeft: '6px' }}>
            {modules.length === 0 ? (
              <div style={{
                padding: '8px 14px',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                fontStyle: 'italic'
              }}>
                Menunggu upload Modul 1...
              </div>
            ) : (
              modules.map((m) => (
                <button
                  key={m.id}
                  className={`docs-sidebar-sublink ${activeDocId === `modul-${m.id}` ? 'active' : ''}`}
                  onClick={() => { onSelectDoc(`modul-${m.id}`); onClose(); }}
                >
                  <span style={{ minWidth: '20px', color: '#64748b', fontSize: '0.75rem' }}>{m.id}.</span>
                  <span className="text-truncate">{m.title}</span>
                </button>
              ))
            )}
          </div>
        )}

        {/* 3. PANDUAN & DEPLOY */}
        <div className="docs-sidebar-section-title">PANDUAN &amp; TOOLS</div>
        <button
          className={`docs-sidebar-link ${activeDocId === 'deploy' ? 'active' : ''}`}
          onClick={() => { onSelectDoc('deploy'); onClose(); }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
              <polyline points="12 12 12 16" />
              <polyline points="9 13 12 10 15 13" />
            </svg>
            <span>Deploy Modul ke Vercel</span>
          </div>
        </button>
      </aside>
    </>
  )
}
