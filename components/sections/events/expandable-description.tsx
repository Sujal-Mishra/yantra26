"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"

interface ExpandableDescriptionProps {
  text: string
  maxLines?: number
}

export function ExpandableDescription({ text, maxLines = 4 }: ExpandableDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  // Split text into lines and check if it needs truncation
  const lines = text.split('\n')
  const needsTruncation = lines.length > maxLines || text.length > 400
  
  const displayText = isExpanded || !needsTruncation 
    ? text 
    : lines.slice(0, maxLines).join('\n')

  return (
    <div className="font-light prose prose-slate max-w-none">
      <ReactMarkdown 
        components={{
          p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="list-disc list-inside mb-4">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal list-inside mb-4">{children}</ol>,
          li: ({ children }) => <li className="mb-1">{children}</li>,
          h1: ({ children }) => <h1 className="text-2xl font-bold mb-3 mt-4">{children}</h1>,
          h2: ({ children }) => <h2 className="text-xl font-bold mb-2 mt-3">{children}</h2>,
          h3: ({ children }) => <h3 className="text-lg font-semibold mb-2 mt-2">{children}</h3>,
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          code: ({ children }) => <code className="bg-slate-100 px-1 py-0.5 rounded text-sm">{children}</code>,
          a: ({ children, href }) => <a href={href} className="text-primary-s hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
        }}
      >
        {displayText}
      </ReactMarkdown>
      {needsTruncation && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-primary-s hover:underline mt-2 font-medium"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  )
}
