import { useState } from 'react'

export default function Sidebar({
  activeDocId,
  onSelectDoc,
  isOpen,
  onClose,
  materials = [],
  modules = []
}) {
  const [openSections, setOpenSections] = useState({
    materiKuliah: true,
    wisataCandi: true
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
            PAB I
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
            <span>Peta Materi &amp; Proyek</span>
          </div>
        </button>

        {/* 2. MATERI KULIAH (SESUAI SLIDE & PDF) */}
        <div className="docs-sidebar-section-title">
          MATERI KULIAH ({materials.length})
        </div>
        <button
          className="docs-sidebar-link"
          onClick={() => toggleSection('materiKuliah')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
              <path d="M8 7h8" />
              <path d="M8 11h6" />
            </svg>
            <span>Materi Teori &amp; Latihan</span>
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
              transform: openSections.materiKuliah ? 'rotate(90deg)' : 'none',
              transition: 'transform 0.15s ease'
            }}
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {openSections.materiKuliah && (
          <div style={{ paddingLeft: '6px' }}>
            {materials.map((mat) => (
              <button
                key={mat.id}
                className={`docs-sidebar-sublink ${activeDocId === `materi-${mat.id}` ? 'active' : ''}`}
                onClick={() => { onSelectDoc(`materi-${mat.id}`); onClose(); }}
              >
                <span style={{ minWidth: '20px', color: '#64748b', fontSize: '0.75rem' }}>{mat.id}.</span>
                <span className="text-truncate">{mat.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* 3. PRAKTIKUM PROYEK WISATA CANDI */}
        <div className="docs-sidebar-section-title">
          PRAKTIKUM PROYEK ({modules.length})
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
            {modules.map((m) => (
              <button
                key={m.id}
                className={`docs-sidebar-sublink ${activeDocId === `modul-${m.id}` ? 'active' : ''}`}
                onClick={() => { onSelectDoc(`modul-${m.id}`); onClose(); }}
              >
                <span style={{ minWidth: '20px', color: '#64748b', fontSize: '0.75rem' }}>{m.id}.</span>
                <span className="text-truncate">{m.title}</span>
              </button>
            ))}
          </div>
        )}
      </aside>
    </>
  )
}
