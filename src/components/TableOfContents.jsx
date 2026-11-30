import { useState, useEffect } from 'react'

export default function TableOfContents({ items = [] }) {
  const [activeId, setActiveId] = useState('')
  const currentActiveId = items.some(
    (item) => item.id === activeId || item.subsections?.some((sub) => sub.id === activeId)
  )
    ? activeId
    : (items[0]?.id || '')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i]
        if (item.subsections) {
          for (let j = item.subsections.length - 1; j >= 0; j--) {
            const sub = item.subsections[j]
            const subEl = document.getElementById(sub.id)
            if (subEl && subEl.offsetTop <= scrollPosition) {
              setActiveId(sub.id)
              return
            }
          }
        }
        const element = document.getElementById(item.id)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(item.id)
          return
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [items])

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -72
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
      setActiveId(id)
    }
  }

  if (!items || items.length === 0) return null

  return (
    <aside className="docs-sidebar-right">
      <div className="docs-toc-header">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="16" y2="18" />
        </svg>
        <span>On this page</span>
      </div>

      <ul className="docs-toc-list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`docs-toc-link ${currentActiveId === item.id ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, item.id)}
            >
              {item.number ? `${item.number}. ${item.title}` : item.title}
            </a>

            {item.subsections && item.subsections.length > 0 && (
              <ul className="docs-toc-list" style={{ paddingLeft: '8px', marginTop: '2px' }}>
                {item.subsections.map((sub) => (
                  <li key={sub.id}>
                    <a
                      href={`#${sub.id}`}
                      className={`docs-toc-link docs-toc-sublink ${currentActiveId === sub.id ? 'active' : ''}`}
                      onClick={(e) => scrollToSection(e, sub.id)}
                    >
                      {sub.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  )
}
