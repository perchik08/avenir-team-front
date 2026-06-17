import type { RichTextInlineNode, RichTextNode } from './richTextTypes'

function parseInline(markdown: string): RichTextInlineNode[] {
  const nodes: RichTextInlineNode[] = []
  const pattern = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g
  let cursor = 0

  for (const match of markdown.matchAll(pattern)) {
    if (match.index === undefined) {
      continue
    }

    if (match.index > cursor) {
      nodes.push({ text: markdown.slice(cursor, match.index) })
    }

    if (match[2]) {
      nodes.push({ text: match[2], bold: true })
    } else if (match[3]) {
      nodes.push({ text: match[3], italic: true })
    } else if (match[4]) {
      nodes.push({ text: match[4], code: true })
    } else if (match[5] && match[6]) {
      nodes.push({
        type: 'link',
        url: match[6],
        children: [{ text: match[5] }],
      })
    }

    cursor = match.index + match[0].length
  }

  if (cursor < markdown.length) {
    nodes.push({ text: markdown.slice(cursor) })
  }

  return nodes.length > 0 ? nodes : [{ text: markdown }]
}

function flushParagraph(nodes: RichTextNode[], paragraphLines: string[]) {
  if (paragraphLines.length === 0) {
    return
  }

  nodes.push({
    type: 'paragraph',
    children: parseInline(paragraphLines.join(' ')),
  })
  paragraphLines.length = 0
}

function flushList(nodes: RichTextNode[], listItems: string[], format: 'ordered' | 'unordered' | null) {
  if (!format || listItems.length === 0) {
    return
  }

  nodes.push({
    type: 'list',
    format,
    children: listItems.map((item) => ({
      type: 'list-item',
      children: [{ type: 'paragraph', children: parseInline(item) }],
    })),
  })
  listItems.length = 0
}

export function markdownToRichText(markdown?: string | null): RichTextNode[] {
  if (!markdown?.trim()) {
    return []
  }

  const nodes: RichTextNode[] = []
  const paragraphLines: string[] = []
  const listItems: string[] = []
  let listFormat: 'ordered' | 'unordered' | null = null
  let codeLines: string[] | null = null
  let codeLanguage = ''

  for (const rawLine of markdown.replace(/\r\n/g, '\n').split('\n')) {
    const line = rawLine.trimEnd()
    const trimmed = line.trim()
    const codeFence = trimmed.match(/^```(\w+)?\s*$/)

    if (codeFence) {
      if (codeLines) {
        nodes.push({
          type: 'code',
          language: codeLanguage || undefined,
          children: [{ text: codeLines.join('\n') }],
        })
        codeLines = null
        codeLanguage = ''
      } else {
        flushParagraph(nodes, paragraphLines)
        flushList(nodes, listItems, listFormat)
        listFormat = null
        codeLines = []
        codeLanguage = codeFence[1] ?? ''
      }
      continue
    }

    if (codeLines) {
      codeLines.push(line)
      continue
    }

    if (!trimmed) {
      flushParagraph(nodes, paragraphLines)
      flushList(nodes, listItems, listFormat)
      listFormat = null
      continue
    }

    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/)
    if (heading) {
      flushParagraph(nodes, paragraphLines)
      flushList(nodes, listItems, listFormat)
      listFormat = null
      nodes.push({
        type: 'heading',
        level: heading[1].length as 1 | 2 | 3 | 4 | 5 | 6,
        children: parseInline(heading[2]),
      })
      continue
    }

    const unorderedItem = trimmed.match(/^[-*]\s+(.+)$/)
    const orderedItem = trimmed.match(/^\d+\.\s+(.+)$/)
    if (unorderedItem || orderedItem) {
      flushParagraph(nodes, paragraphLines)
      const nextFormat = orderedItem ? 'ordered' : 'unordered'
      if (listFormat && listFormat !== nextFormat) {
        flushList(nodes, listItems, listFormat)
      }
      listFormat = nextFormat
      listItems.push((unorderedItem ?? orderedItem)?.[1] ?? '')
      continue
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph(nodes, paragraphLines)
      flushList(nodes, listItems, listFormat)
      listFormat = null
      nodes.push({
        type: 'quote',
        children: parseInline(trimmed.replace(/^>\s+/, '')),
      })
      continue
    }

    flushList(nodes, listItems, listFormat)
    listFormat = null
    paragraphLines.push(trimmed)
  }

  if (codeLines) {
    nodes.push({
      type: 'code',
      language: codeLanguage || undefined,
      children: [{ text: codeLines.join('\n') }],
    })
  }

  flushParagraph(nodes, paragraphLines)
  flushList(nodes, listItems, listFormat)

  return nodes
}
