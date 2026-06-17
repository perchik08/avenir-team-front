import type { ArticleCard } from '@/types/article'
import type { Tag } from '@/types/tag'

export type BlogPageArticle = ArticleCard

export type BlogFilterTag = Pick<Tag, 'title' | 'slug'>
