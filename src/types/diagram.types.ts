import type { NcxNode } from './node.types'
import type { NcxEdge } from './edge.types'

export interface DiagramMeta {
  id: string
  title: string
  description?: string
  createdAt: string
  updatedAt: string
  version: number
  tags: string[]
}

export interface Diagram {
  meta: DiagramMeta
  nodes: NcxNode[]
  edges: NcxEdge[]
  viewport: { x: number; y: number; zoom: number }
}
