import type { Node } from '@xyflow/react'

export type ArchLayer = 'infrastructure' | 'platform' | 'software' | 'applications' | 'none'

export type ColorToken =
  | 'gpu'
  | 'k8s'
  | 'network'
  | 'storage'
  | 'monitoring'
  | 'nim'
  | 'security'
  | 'inference'
  | 'default'

export interface NcxNodeData extends Record<string, unknown> {
  label: string
  category: string
  layer: ArchLayer
  icon: string
  colorToken: ColorToken
  description?: string
  metadata?: Record<string, string>
  isLocked?: boolean
  isLayerGroup?: boolean
  layerIndex?: number
}

export type NcxNode = Node<NcxNodeData>
