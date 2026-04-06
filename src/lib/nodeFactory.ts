import type { LibraryItem } from '@/types/library.types'
import type { NcxNode, ArchLayer, ColorToken } from '@/types/node.types'
import { generateId } from './utils'

export function createNodeFromLibraryItem(
  item: LibraryItem,
  position: { x: number; y: number },
  layer: ArchLayer = 'none',
): NcxNode {
  return {
    id: generateId(),
    type: 'ncxNode',
    position,
    width: item.defaultWidth ?? 180,
    height: item.defaultHeight ?? 80,
    data: {
      label: item.label,
      category: item.id,
      layer,
      icon: item.icon,
      colorToken: (item.colorToken ?? 'default') as ColorToken,
      description: item.description ?? '',
      metadata: { ...(item.metadata ?? {}) },
    },
  }
}

export function createLayerGroupNode(
  layer: ArchLayer,
  label: string,
  position: { x: number; y: number },
  size: { width: number; height: number } = { width: 800, height: 160 },
): NcxNode {
  const layerColors: Record<string, string> = {
    infrastructure: 'gpu',
    platform: 'k8s',
    software: 'nim',
    applications: 'inference',
  }
  return {
    id: generateId(),
    type: 'layerGroup',
    position,
    width: size.width,
    height: size.height,
    data: {
      label,
      category: 'layer-group',
      layer,
      icon: 'Layers',
      colorToken: (layerColors[layer] ?? 'default') as ColorToken,
      isLayerGroup: true,
    },
    style: { zIndex: -1 },
  }
}
