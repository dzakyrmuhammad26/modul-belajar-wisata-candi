import { useMemo } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-dart'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-markup'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-json'

Prism.languages.tree = {
  comment: /(?:←|#).*/,
  punctuation: /[├└│─]+/,
  property: /[a-zA-Z0-9_.-]+\//,
  string: /\.[a-zA-Z0-9_.-]+|[a-zA-Z0-9_-]+\.(?:dart|yaml|yml|xml|json|png|jpg|jpeg|md)/
}

function escapeHtml(str) {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function splitHighlightedHtmlIntoLines(html) {
  const rawLines = (html || '').split('\n')
  const result = []
  const openTags = []

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i]
    const prefix = openTags.join('')

    const tagRegex = /<\/?([a-zA-Z0-9]+)(?:\s+[^>]*?)?>/g
    let match
    const currentLineOpenTags = [...openTags]

    while ((match = tagRegex.exec(line)) !== null) {
      const fullTag = match[0]
      if (fullTag.startsWith('</')) {
        currentLineOpenTags.pop()
      } else if (!fullTag.endsWith('/>')) {
        currentLineOpenTags.push(fullTag)
      }
    }

    const closingTags = []
    for (let j = currentLineOpenTags.length - 1; j >= 0; j--) {
      closingTags.push('</span>')
    }
    const postfix = closingTags.join('')

    result.push(prefix + line + postfix)
    openTags.length = 0
    openTags.push(...currentLineOpenTags)
  }

  return result
}

export default function CodeBlock({
  code = '',
  language = 'dart',
  title = '',
  highlightLines = []
}) {
  const preventCopy = (e) => {
    e.preventDefault()
  }

  const langKey = useMemo(() => {
    const l = (language || '').toLowerCase().trim()
    const cleanTitle = (title || '').toLowerCase()

    if (cleanTitle.endsWith('.dart')) return 'dart'
    if (cleanTitle.endsWith('.yaml') || cleanTitle.endsWith('.yml')) return 'yaml'
    if (cleanTitle.endsWith('.kts') || cleanTitle.endsWith('.gradle')) return 'clike'
    if (cleanTitle.endsWith('.xml') || cleanTitle.endsWith('.plist') || cleanTitle.endsWith('.html')) return 'markup'
    if (cleanTitle.endsWith('.json')) return 'json'

    if (l === 'dart' || l === 'flutter') return 'dart'
    if (l === 'yaml' || l === 'yml') return 'yaml'
    if (l === 'sh' || l === 'terminal' || l === 'shell' || l === 'bash') return 'bash'
    if (l === 'html' || l === 'htm' || l === 'markup' || l === 'xml') return 'markup'
    if (l === 'json') return 'json'
    if (l === 'tree' || l === 'plaintext' || l === 'txt') {
      if (/[├└│]/.test(code) || cleanTitle.includes('struktur') || cleanTitle.includes('tree')) {
        return 'tree'
      }
      return 'plaintext'
    }
    return l || 'dart'
  }, [language, title, code])

  const displayBadge = useMemo(() => {
    if (langKey === 'dart') return 'DART'
    if (langKey === 'yaml') return 'YAML'
    if (langKey === 'clike') return 'GRADLE'
    if (langKey === 'markup') return 'XML'
    if (langKey === 'bash') return 'BASH'
    if (langKey === 'json') return 'JSON'
    if (langKey === 'tree') return 'TREE'
    if (langKey === 'plaintext') return 'TEXT'
    return langKey.toUpperCase()
  }, [langKey])

  const lineData = useMemo(() => {
    if (langKey === 'plaintext' || !code) {
      const lines = (code || '').split('\n')
      return lines.map((line, idx) => ({
        lineNum: idx + 1,
        html: escapeHtml(line),
        isHighlighted: Array.isArray(highlightLines) && highlightLines.includes(idx + 1)
      }))
    }

    try {
      const grammar = Prism.languages[langKey] || Prism.languages.dart || Prism.languages.markup
      const highlightedHtml = Prism.highlight(code, grammar, langKey)
      const lines = splitHighlightedHtmlIntoLines(highlightedHtml)
      return lines.map((htmlLine, idx) => ({
        lineNum: idx + 1,
        html: htmlLine,
        isHighlighted: Array.isArray(highlightLines) && highlightLines.includes(idx + 1)
      }))
    } catch (e) {
      console.warn('Prism highlighting error:', e)
      const lines = (code || '').split('\n')
      return lines.map((line, idx) => ({
        lineNum: idx + 1,
        html: escapeHtml(line),
        isHighlighted: Array.isArray(highlightLines) && highlightLines.includes(idx + 1)
      }))
    }
  }, [code, langKey, highlightLines])

  return (
    <div
      className="docs-codeblock-container"
      onCopy={preventCopy}
      onCut={preventCopy}
      onContextMenu={preventCopy}
      onDragStart={preventCopy}
    >
      <div className="docs-codeblock-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {langKey === 'bash' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#10b981' }}>
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#38bdf8' }}>
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          )}
          <span style={{ fontWeight: 600, color: '#f1f5f9' }}>{title || language}</span>
          <span style={{
            fontSize: '0.65rem',
            padding: '1px 6px',
            borderRadius: '4px',
            background: 'rgba(255, 255, 255, 0.06)',
            color: '#94a3b8',
            textTransform: 'uppercase',
            fontWeight: 600
          }}>
            {displayBadge}
          </span>
        </div>

        <span className="docs-codeblock-readonly-badge" title="Kode dinonaktifkan dari copy-paste agar diketik mandiri">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>Ketik Mandiri</span>
        </span>
      </div>

      <pre className="docs-codeblock-pre">
        <code>
          {lineData.map(({ lineNum, html, isHighlighted }) => (
            <div
              key={lineNum}
              className={`code-line ${isHighlighted ? 'highlighted-line' : ''}`}
            >
              <span className="line-number">{lineNum}</span>
              <span
                className="line-content"
                dangerouslySetInnerHTML={{ __html: html || '&nbsp;' }}
              />
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
