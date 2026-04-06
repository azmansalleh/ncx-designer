import type { Edge } from '@xyflow/react'

export type EdgeCategory =
  | 'data-flow'
  | 'network'
  | 'api-call'
  | 'control-plane'
  | 'dependency'

export interface NcxEdgeData extends Record<string, unknown> {
  label?: string
  category: EdgeCategory
  protocol?: string
  animated?: boolean
  colorToken?: string
}

export type NcxEdge = Edge<NcxEdgeData>
