import { useCallback, useRef } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  SelectionMode,
  useReactFlow,
  type OnSelectionChangeParams,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useStore } from '@/store'
import { nodeTypes } from '@/components/nodes'
import { edgeTypes } from '@/components/edges'
import { createNodeFromLibraryItem, createLayerGroupNode } from '@/lib/nodeFactory'
import type { LibraryItem } from '@/types/library.types'
import type { ArchLayer } from '@/types/node.types'

export function DiagramCanvas() {
  const nodes = useStore((s) => s.nodes)
  const edges = useStore((s) => s.edges)
  const onNodesChange = useStore((s) => s.onNodesChange)
  const onEdgesChange = useStore((s) => s.onEdgesChange)
  const onConnect = useStore((s) => s.onConnect)
  const addNode = useStore((s) => s.addNode)
  const setSelection = useStore((s) => s.setSelection)
  const isGridVisible = useStore((s) => s.isGridVisible)
  const isSnapToGrid = useStore((s) => s.isSnapToGrid)
  const isPresentationMode = useStore((s) => s.isPresentationMode)

  const reactFlow = useReactFlow()
  const containerRef = useRef<HTMLDivElement>(null)

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()

      // Component node drop
      const nodeData = e.dataTransfer.getData('application/ncx-node')
      if (nodeData) {
        const item = JSON.parse(nodeData) as LibraryItem
        const bounds = containerRef.current?.getBoundingClientRect()
        if (!bounds) return
        const position = reactFlow.screenToFlowPosition({
          x: e.clientX - bounds.left,
          y: e.clientY - bounds.top,
        })
        addNode(createNodeFromLibraryItem(item, position))
        return
      }

      // Layer group drop
      const layerData = e.dataTransfer.getData('application/ncx-layer')
      if (layerData) {
        const layer = JSON.parse(layerData) as { layer: ArchLayer; label: string }
        const bounds = containerRef.current?.getBoundingClientRect()
        if (!bounds) return
        const position = reactFlow.screenToFlowPosition({
          x: e.clientX - bounds.left - 400,
          y: e.clientY - bounds.top - 80,
        })
        addNode(createLayerGroupNode(layer.layer, layer.label, position))
      }
    },
    [reactFlow, addNode],
  )

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  const onSelectionChange = useCallback(
    ({ nodes: selNodes, edges: selEdges }: OnSelectionChangeParams) => {
      setSelection(
        selNodes.map((n) => n.id),
        selEdges.map((e) => e.id),
      )
    },
    [setSelection],
  )

  return (
    <div ref={containerRef} className="flex-1 h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onSelectionChange={onSelectionChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={{ type: 'ncxEdge', data: { category: 'data-flow', animated: false } }}
        snapToGrid={isSnapToGrid}
        snapGrid={[16, 16]}
        selectionMode={SelectionMode.Partial}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        minZoom={0.1}
        maxZoom={3}
        deleteKeyCode={['Backspace', 'Delete']}
        proOptions={{ hideAttribution: true }}
        style={{ background: '#0a0a0a' }}
      >
        {isGridVisible && (
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1}
            color="rgba(255,255,255,0.06)"
          />
        )}
        {!isPresentationMode && (
          <Controls
            position="bottom-left"
            style={{ marginBottom: 16, marginLeft: 16 }}
          />
        )}
        {!isPresentationMode && (
          <MiniMap
            position="bottom-right"
            style={{ background: '#111', border: '1px solid #222' }}
            nodeColor={(node) => {
              const data = node.data as { colorToken?: string }
              if (!data.colorToken) return '#333'
              const colors: Record<string, string> = {
                gpu: '#76b900', k8s: '#0099ff', network: '#6060ff',
                storage: '#ffcc00', monitoring: '#ff4488', nim: '#aa00ff',
                security: '#ff6600', inference: '#00ccaa', default: '#333',
              }
              return colors[data.colorToken] ?? '#333'
            }}
            maskColor="rgba(0,0,0,0.7)"
          />
        )}
      </ReactFlow>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-5xl mb-3 opacity-10">⬡</div>
            <div className="text-gray-700 text-sm font-medium">Drag components from the sidebar</div>
            <div className="text-gray-800 text-xs mt-1">or load a template to get started</div>
          </div>
        </div>
      )}
    </div>
  )
}
