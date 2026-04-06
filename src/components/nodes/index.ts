import type { NodeTypes } from '@xyflow/react'
import { NcxNode } from './NcxNode'
import { LayerGroupNode } from './LayerGroupNode'

export const nodeTypes: NodeTypes = {
  ncxNode: NcxNode as NodeTypes['ncxNode'],
  layerGroup: LayerGroupNode as NodeTypes['layerGroup'],
}
