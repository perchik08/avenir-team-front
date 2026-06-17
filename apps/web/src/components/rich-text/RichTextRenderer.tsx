import Link from 'next/link'
import type { ComponentProps } from 'react'
import type * as React from 'react'

import { createHeadingIdFactory, getNodeText } from './richTextAnchors'
import type {
  RichTextCodeNode,
  RichTextInfoBoxNode,
  RichTextInlineNode,
  RichTextListItemNode,
  RichTextNode,
  RichTextTableNode,
} from './richTextTypes'
import { CtaBlock } from './blocks/CtaBlock'
import { Heading } from './blocks/Heading'
import { ImageBlock } from './blocks/ImageBlock'
import { InfoBox } from './blocks/InfoBox'
import { Paragraph } from './blocks/Paragraph'
import { Quote } from './blocks/Quote'
import { Table } from './blocks/Table'

type RichTextRendererProps = {
  content: RichTextNode[]
}

type LinkChildren = ComponentProps<typeof Link>['children']

function renderTextMark(node: Extract<RichTextInlineNode, { text: string }>, key: string): React.ReactNode {
  let content: React.ReactNode = node.text

  if (node.code) {
    content = <code>{content}</code>
  }

  if (node.bold) {
    content = <strong>{content}</strong>
  }

  if (node.italic) {
    content = <em>{content}</em>
  }

  if (node.underline) {
    content = <u>{content}</u>
  }

  if (node.strikethrough) {
    content = <s>{content}</s>
  }

  return <span key={key}>{content}</span>
}

function renderInlineNodes(children?: RichTextInlineNode[], keyPrefix = 'inline'): React.ReactNode {
  return (children ?? []).map((child, index) => {
    const key = `${keyPrefix}-${index}`

    if ('text' in child) {
      return renderTextMark(child, key)
    }

    if (child.type === 'link' && child.url) {
      const linkContent = renderInlineNodes(child.children, `${key}-link`)

      if (child.url.startsWith('/')) {
        return (
          <Link key={key} href={child.url}>
            {linkContent as LinkChildren}
          </Link>
        )
      }

      return (
        <a key={key} href={child.url} target="_blank" rel="noopener noreferrer">
          {linkContent}
        </a>
      )
    }

    return null
  })
}

function renderListItemChildren(children?: RichTextListItemNode['children'], keyPrefix = 'list-item'): React.ReactNode {
  return (children ?? []).map((child, index) => {
    const key = `${keyPrefix}-${index}`

    if ('text' in child || child.type === 'link') {
      return renderInlineNodes([child as RichTextInlineNode], key)
    }

    if (child.type === 'paragraph') {
      return <Paragraph key={key}>{renderInlineNodes(child.children, key)}</Paragraph>
    }

    return null
  })
}

function renderInfoBoxChildren(children?: RichTextInfoBoxNode['children'], keyPrefix = 'info'): React.ReactNode {
  return (children ?? []).map((child, index) => {
    const key = `${keyPrefix}-${index}`

    if ('text' in child || child.type === 'link') {
      return renderInlineNodes([child as RichTextInlineNode], key)
    }

    if (child.type === 'paragraph') {
      return <Paragraph key={key}>{renderInlineNodes(child.children, key)}</Paragraph>
    }

    return null
  })
}

function renderCodeBlock(node: RichTextCodeNode) {
  const code = getNodeText(node).replace(/\n$/, '')

  if (!code) {
    return null
  }

  return (
    <pre className="rich-text__code">
      <code data-language={node.language || undefined}>{code}</code>
    </pre>
  )
}

function renderTable(node: RichTextTableNode) {
  const rows = (node.children ?? []).map((row) => ({
    cells: (row.children ?? []).map((cell) => ({
      content: renderInlineNodes(cell.children),
      isHeader: cell.type === 'table-header-cell',
    })),
  }))

  return <Table rows={rows} />
}

function renderNode(node: RichTextNode, key: string, getHeadingId: (title: string) => string): React.ReactNode {
  switch (node.type) {
    case 'paragraph':
      return <Paragraph key={key}>{renderInlineNodes(node.children, key)}</Paragraph>
    case 'heading': {
      const title = getNodeText(node)
      const id = node.level === 2 || node.level === 3 ? getHeadingId(title) : undefined

      return (
        <Heading key={key} id={id} level={node.level}>
          {renderInlineNodes(node.children, key)}
        </Heading>
      )
    }
    case 'list': {
      const ListTag = node.format === 'ordered' ? 'ol' : 'ul'

      return (
        <ListTag key={key} className="rich-text__list">
          {(node.children ?? []).map((item, index) => (
            <li key={`${key}-${index}`}>{renderListItemChildren(item.children, `${key}-${index}`)}</li>
          ))}
        </ListTag>
      )
    }
    case 'quote':
      return <Quote key={key}>{renderInlineNodes(node.children, key)}</Quote>
    case 'code':
      return <div key={key}>{renderCodeBlock(node)}</div>
    case 'image':
      return <ImageBlock key={key} image={node.image} />
    case 'table':
      return <div key={key}>{renderTable(node)}</div>
    case 'info-box':
      return (
        <InfoBox key={key} title={node.title} variant={node.variant}>
          {renderInfoBoxChildren(node.children, key)}
        </InfoBox>
      )
    case 'cta':
      return <CtaBlock key={key} title={node.title} description={node.description} label={node.label} url={node.url} />
    case 'list-item':
      return <li key={key}>{renderListItemChildren(node.children, key)}</li>
    default:
      return null
  }
}

export function RichTextRenderer({ content }: RichTextRendererProps) {
  const getHeadingId = createHeadingIdFactory()

  if (!content.length) {
    return null
  }

  return <div className="rich-text">{content.map((node, index) => renderNode(node, String(index), getHeadingId))}</div>
}
