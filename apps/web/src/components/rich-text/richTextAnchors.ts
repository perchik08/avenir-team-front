import type { RichTextInlineNode, RichTextNode, TocItem } from './richTextTypes'

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё\s-]/gi, '')
    .replace(/\s+/g, '-')
}

function getInlineText(children?: RichTextInlineNode[]): string {
  return (children ?? [])
    .map((child) => {
      if ('text' in child) {
        return child.text
      }

      return getInlineText(child.children)
    })
    .join('')
}

export function getNodeText(node: Pick<RichTextNode, 'type'> & { children?: RichTextInlineNode[] }) {
  return getInlineText(node.children)
}

function getUniqueHeadingId(title: string, counts: Map<string, number>) {
  const baseId = slugifyHeading(title) || 'section'
  const count = counts.get(baseId) ?? 0

  counts.set(baseId, count + 1)

  return count === 0 ? baseId : `${baseId}-${count + 1}`
}

export function createHeadingIdFactory() {
  const counts = new Map<string, number>()

  return (title: string) => getUniqueHeadingId(title, counts)
}

export function extractTableOfContents(content: RichTextNode[]): TocItem[] {
  const counts = new Map<string, number>()

  return content.flatMap((node) => {
    if (node.type !== 'heading' || (node.level !== 2 && node.level !== 3)) {
      return []
    }

    const title = getNodeText(node).trim()

    if (!title) {
      return []
    }

    return [
      {
        id: getUniqueHeadingId(title, counts),
        title,
        level: node.level,
      },
    ]
  })
}
