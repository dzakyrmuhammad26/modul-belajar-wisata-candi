import React from 'react'

/**
 * Render inline formatting: `code`, **bold** (including `code` inside bold), and *italic*.
 */
function renderInlineTokens(str, keyPrefix = 't') {
  if (!str) return null
  const tokens = str.split(/(\*\*[^*]+?\*\*|`[^`]+`|\*[^*\n]+?\*)/g)

  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return <strong key={key}>{renderInlineTokens(token.slice(2, -2), key)}</strong>
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={key} className="doc-inline-code">
          {token.slice(1, -1)}
        </code>
      )
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return <em key={key}>{renderInlineTokens(token.slice(1, -1), key)}</em>
    }
    return token
  })
}

export default function FormattedText({ text = '' }) {
  if (!text) return null
  return <span>{renderInlineTokens(String(text))}</span>
}

/**
 * Render multi-line prose cleanly into <p>, <ul>, and <ol> elements.
 */
export function RichText({ text = '', className = 'docs-paragraph' }) {
  if (!text) return null

  const lines = String(text).split('\n')
  const blocks = []
  let listType = null
  let listItems = []
  let paraLines = []

  const flushPara = () => {
    if (paraLines.length > 0) {
      blocks.push({ type: 'p', content: paraLines.join(' ') })
      paraLines = []
    }
  }

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: listType, items: listItems })
      listType = null
      listItems = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushPara()
      flushList()
      continue
    }

    const ulMatch = line.match(/^[-•]\s+(.+)$/)
    const olMatch = line.match(/^\d+\.\s+(.+)$/)

    if (ulMatch) {
      flushPara()
      if (listType && listType !== 'ul') flushList()
      listType = 'ul'
      listItems.push(ulMatch[1])
    } else if (olMatch) {
      flushPara()
      if (listType && listType !== 'ol') flushList()
      listType = 'ol'
      listItems.push(olMatch[1])
    } else {
      flushList()
      paraLines.push(line)
    }
  }

  flushPara()
  flushList()

  return (
    <>
      {blocks.map((blk, idx) => {
        if (blk.type === 'ul') {
          return (
            <ul key={idx} className="docs-list">
              {blk.items.map((item, i) => (
                <li key={i}>{renderInlineTokens(item, `ul-${idx}-${i}`)}</li>
              ))}
            </ul>
          )
        }
        if (blk.type === 'ol') {
          return (
            <ol key={idx} className="docs-list">
              {blk.items.map((item, i) => (
                <li key={i}>{renderInlineTokens(item, `ol-${idx}-${i}`)}</li>
              ))}
            </ol>
          )
        }
        return (
          <p key={idx} className={className}>
            {renderInlineTokens(blk.content, `p-${idx}`)}
          </p>
        )
      })}
    </>
  )
}
