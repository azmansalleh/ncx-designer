import { X, Plus, Trash2 } from 'lucide-react'
import { useStore } from '@/store'
import { NodeIcon } from '@/components/nodes/NodeIcon'
import { getTokenColor, COLOR_TOKEN_MAP } from '@/lib/utils'
import type { ColorToken } from '@/types/node.types'
import type { EdgeCategory } from '@/types/edge.types'

const EDGE_CATEGORIES: EdgeCategory[] = ['data-flow', 'network', 'api-call', 'control-plane', 'dependency']
const LAYERS = ['infrastructure', 'platform', 'software', 'applications', 'none'] as const

export function InspectorPanel() {
  const selectedNodeIds = useStore((s) => s.selectedNodeIds)
  const selectedEdgeIds = useStore((s) => s.selectedEdgeIds)
  const nodes = useStore((s) => s.nodes)
  const edges = useStore((s) => s.edges)
  const updateNodeData = useStore((s) => s.updateNodeData)
  const updateEdgeData = useStore((s) => s.updateEdgeData)
  const removeNodes = useStore((s) => s.removeNodes)
  const removeEdges = useStore((s) => s.removeEdges)
  const setSelection = useStore((s) => s.setSelection)

  const selectedNode = selectedNodeIds.length === 1
    ? nodes.find((n) => n.id === selectedNodeIds[0])
    : null

  const selectedEdge = selectedEdgeIds.length === 1
    ? edges.find((e) => e.id === selectedEdgeIds[0])
    : null

  if (!selectedNode && !selectedEdge) {
    return (
      <div className="flex flex-col h-full bg-[#0d0d0d] border-l border-white/5 items-center justify-center">
        <div className="text-center px-4">
          <div className="text-gray-700 text-[11px]">Select a node or edge to inspect</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-[#0d0d0d] border-l border-white/5 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/5 shrink-0">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
          {selectedNode ? 'Node Properties' : 'Edge Properties'}
        </span>
        <button
          onClick={() => setSelection([], [])}
          className="p-1 rounded hover:bg-white/5 text-gray-600 hover:text-gray-300 transition-colors"
        >
          <X size={12} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {selectedNode && (
          <NodeForm
            node={selectedNode}
            onUpdate={(patch) => updateNodeData(selectedNode.id, patch)}
            onDelete={() => { removeNodes([selectedNode.id]); setSelection([], []) }}
          />
        )}
        {selectedEdge && (
          <EdgeForm
            edge={selectedEdge}
            onUpdate={(patch) => updateEdgeData(selectedEdge.id, patch)}
            onDelete={() => { removeEdges([selectedEdge.id]); setSelection([], []) }}
          />
        )}
      </div>
    </div>
  )
}

// ─── Node Form ────────────────────────────────────────────────────────────────

function NodeForm({ node, onUpdate, onDelete }: {
  node: ReturnType<typeof useStore.getState>['nodes'][0]
  onUpdate: (patch: Partial<typeof node.data>) => void
  onDelete: () => void
}) {
  const data = node.data
  const accentColor = getTokenColor(data.colorToken)

  const updateMeta = (key: string, value: string) => {
    onUpdate({ metadata: { ...(data.metadata ?? {}), [key]: value } })
  }
  const removeMeta = (key: string) => {
    const { [key]: _, ...rest } = data.metadata ?? {}
    onUpdate({ metadata: rest })
  }
  const addMeta = () => {
    onUpdate({ metadata: { ...(data.metadata ?? {}), '': '' } })
  }

  return (
    <>
      {/* Icon + label preview */}
      <div className="flex items-center gap-2 p-2.5 rounded-lg" style={{ background: `${accentColor}10`, border: `1px solid ${accentColor}22` }}>
        <div className="p-1.5 rounded" style={{ background: `${accentColor}20`, color: accentColor }}>
          <NodeIcon name={data.icon} size={16} />
        </div>
        <div>
          <div className="text-[12px] font-semibold text-white">{data.label}</div>
          <div className="text-[10px] text-gray-500">{data.category}</div>
        </div>
      </div>

      <Field label="Label">
        <input
          className="inspector-input"
          value={data.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
        />
      </Field>

      <Field label="Description">
        <textarea
          className="inspector-input resize-none h-14"
          value={data.description ?? ''}
          onChange={(e) => onUpdate({ description: e.target.value })}
        />
      </Field>

      <Field label="Layer">
        <select
          className="inspector-input"
          value={data.layer}
          onChange={(e) => onUpdate({ layer: e.target.value as typeof data.layer })}
        >
          {LAYERS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </Field>

      <Field label="Color">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(COLOR_TOKEN_MAP) as ColorToken[]).map((token) => (
            <button
              key={token}
              onClick={() => onUpdate({ colorToken: token })}
              className="w-5 h-5 rounded-full border-2 transition-transform hover:scale-110"
              style={{
                background: COLOR_TOKEN_MAP[token],
                borderColor: data.colorToken === token ? '#fff' : 'transparent',
              }}
              title={token}
            />
          ))}
        </div>
      </Field>

      {/* Metadata */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="field-label">Metadata</label>
          <button onClick={addMeta} className="text-gray-600 hover:text-gray-300 transition-colors">
            <Plus size={12} />
          </button>
        </div>
        <div className="space-y-1">
          {Object.entries(data.metadata ?? {}).map(([k, v]) => (
            <div key={k} className="flex gap-1">
              <input
                className="inspector-input flex-1 font-mono"
                value={k}
                placeholder="key"
                onChange={(e) => {
                  const { [k]: val, ...rest } = data.metadata ?? {}
                  onUpdate({ metadata: { ...rest, [e.target.value]: val } })
                }}
              />
              <input
                className="inspector-input flex-1"
                value={v}
                placeholder="value"
                onChange={(e) => updateMeta(k, e.target.value)}
              />
              <button onClick={() => removeMeta(k)} className="text-gray-700 hover:text-red-400 transition-colors shrink-0">
                <Trash2 size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onDelete}
        className="w-full text-[11px] py-1.5 rounded border border-red-900/50 text-red-400 hover:bg-red-900/20 transition-colors"
      >
        Delete Node
      </button>
    </>
  )
}

// ─── Edge Form ────────────────────────────────────────────────────────────────

function EdgeForm({ edge, onUpdate, onDelete }: {
  edge: ReturnType<typeof useStore.getState>['edges'][0]
  onUpdate: (patch: Partial<NonNullable<typeof edge.data>>) => void
  onDelete: () => void
}) {
  const data = edge.data ?? { category: 'data-flow' as EdgeCategory }

  return (
    <>
      <Field label="Label">
        <input
          className="inspector-input"
          value={data.label ?? ''}
          onChange={(e) => onUpdate({ label: e.target.value })}
        />
      </Field>

      <Field label="Type">
        <select
          className="inspector-input"
          value={data.category}
          onChange={(e) => onUpdate({ category: e.target.value as EdgeCategory })}
        >
          {EDGE_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field label="Protocol">
        <input
          className="inspector-input"
          value={data.protocol ?? ''}
          placeholder="e.g. gRPC, HTTP/2, RDMA"
          onChange={(e) => onUpdate({ protocol: e.target.value })}
        />
      </Field>

      <Field label="Animated">
        <button
          onClick={() => onUpdate({ animated: !data.animated })}
          className={`w-10 h-5 rounded-full transition-colors relative ${data.animated ? 'bg-[#76b900]' : 'bg-gray-700'}`}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${data.animated ? 'translate-x-5' : 'translate-x-0.5'}`}
          />
        </button>
      </Field>

      <button
        onClick={onDelete}
        className="w-full text-[11px] py-1.5 rounded border border-red-900/50 text-red-400 hover:bg-red-900/20 transition-colors"
      >
        Delete Edge
      </button>
    </>
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="field-label block mb-1">{label}</label>
      {children}
    </div>
  )
}
