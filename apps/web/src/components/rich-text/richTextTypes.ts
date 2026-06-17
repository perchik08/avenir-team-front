import type { StrapiMedia } from '@/types/strapi'

export type RichTextMark = {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strikethrough?: boolean
  code?: boolean
}

export type RichTextLinkNode = {
  type: 'link'
  url: string
  children: RichTextInlineNode[]
}

export type RichTextInlineNode = RichTextMark | RichTextLinkNode

export type RichTextParagraphNode = {
  type: 'paragraph'
  children?: RichTextInlineNode[]
}

export type RichTextHeadingNode = {
  type: 'heading'
  level?: 1 | 2 | 3 | 4 | 5 | 6
  children?: RichTextInlineNode[]
}

export type RichTextListItemNode = {
  type: 'list-item'
  children?: RichTextInlineNode[] | RichTextParagraphNode[]
}

export type RichTextListNode = {
  type: 'list'
  format?: 'ordered' | 'unordered'
  children?: RichTextListItemNode[]
}

export type RichTextQuoteNode = {
  type: 'quote'
  children?: RichTextInlineNode[]
}

export type RichTextCodeNode = {
  type: 'code'
  language?: string
  children?: RichTextInlineNode[]
}

export type RichTextImageNode = {
  type: 'image'
  image?: StrapiMedia | null
}

export type RichTextTableCellNode = {
  type?: 'table-cell' | 'table-header-cell'
  children?: RichTextInlineNode[]
}

export type RichTextTableRowNode = {
  type?: 'table-row'
  children?: RichTextTableCellNode[]
}

export type RichTextTableNode = {
  type: 'table'
  children?: RichTextTableRowNode[]
}

export type RichTextInfoBoxNode = {
  type: 'info-box'
  variant?: 'info' | 'success' | 'warning'
  title?: string
  children?: RichTextInlineNode[] | RichTextParagraphNode[]
}

export type RichTextCtaNode = {
  type: 'cta'
  title?: string
  description?: string
  label?: string
  url?: string
}

export type RichTextNode =
  | RichTextParagraphNode
  | RichTextHeadingNode
  | RichTextListNode
  | RichTextListItemNode
  | RichTextQuoteNode
  | RichTextCodeNode
  | RichTextImageNode
  | RichTextTableNode
  | RichTextInfoBoxNode
  | RichTextCtaNode

export type TocItem = {
  id: string
  title: string
  level: 2 | 3
}
