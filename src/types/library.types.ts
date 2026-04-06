import type { ArchLayer, ColorToken } from './node.types'

export interface LibraryItem {
  id: string
  label: string
  description?: string
  icon: string
  colorToken: ColorToken
  defaultWidth?: number
  defaultHeight?: number
  tags?: string[]
  metadata?: Record<string, string>
}

export interface LibraryCategory {
  id: string
  label: string
  icon: string
  layer: ArchLayer
  items: LibraryItem[]
}

export interface ComponentLibrary {
  version: string
  categories: LibraryCategory[]
}
