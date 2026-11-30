import React from 'react'

export default function FormattedText({ text = '' }) {
  if (!text) return null

  const parts = text.split(/(`[^`]+`)/g)

  const renderInlineStyles = (str, keyPrefix) => {
    const boldParts = str.split(/(\*\*[^*]+\*\*)/g)
    return boldParts.map((bPart, bIdx) => {
      if (bPart.startsWith('**') && bPart.endsWith('**')) {
        return <strong key={`${keyPrefix}-b-${bIdx}`}>{bPart.slice(2, -2)}</strong>
      }
      if (bPart.includes('*')) {
        const italicParts = bPart.split(/(\*[^*]+\*)/g)
        return italicParts.map((iPart, iIdx) => {
          if (iPart.startsWith('*') && iPart.endsWith('*')) {
            return <em key={`${keyPrefix}-i-${bIdx}-${iIdx}`}>{iPart.slice(1, -1)}</em>
          }
          return iPart
        })
      }
      return bPart
    })
  }

  return (
    <span>
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={index} className="doc-inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }
        return <React.Fragment key={index}>{renderInlineStyles(part, index)}</React.Fragment>
      })}
    </span>
  )
}
