import { memo } from 'react'
import { Handle, Position, NodeResizer } from '@xyflow/react'
import type { NodeProps } from '@xyflow/react'
import type { NcxNodeData } from '@/types/node.types'
import { NodeIcon } from './NodeIcon'
import { getTokenColor } from '@/lib/utils'
import { useStore } from '@/store'

function NcxNodeComponent({ id, selected }: NodeProps) {
  const node = useStore((s) => s.nodes.find((n) => n.id === id))
  const setSelection = useStore((s) => s.setSelection)

  if (!node) return null
  const data = node.data as NcxNodeData
  const accentColor = getTokenColor(data.colorToken)

  return (
    <div
      className="relative rounded-lg border bg-[#111] text-white shadow-lg transition-all"
      style={{
        borderColor: selected ? accentColor : '#2a2a2a',
        borderLeftWidth: 3,
        borderLeftColor: accentColor,
        minWidth: 140,
        minHeight: 60,
        boxShadow: selected ? `0 0 0 1px ${accentColor}33, 0 4px 16px rgba(0,0,0,0.6)` : '0 2px 8px rgba(0,0,0,0.5)',
      }}
      onClick={() => setSelection([id], [])}
    >
      <NodeResizer
        isVisible={selected as boolean | undefined}
        minWidth={120}
        minHeight={55}
        lineStyle={{ borderColor: accentColor }}
        handleStyle={{ background: accentColor, border: '2px solid #0a0a0a' }}
      />

      <Handle type="target" position={Position.Top} style={{ background: '#333', borderColor: '#555' }} />
      <Handle type="target" position={Position.Left} style={{ background: '#333', borderColor: '#555' }} />
      <Handle type="source" position={Position.Bottom} style={{ background: '#333', borderColor: '#555' }} />
      <Handle type="source" position={Position.Right} style={{ background: '#333', borderColor: '#555' }} />

      <div className="flex items-start gap-2 px-3 py-2.5 h-full">
        <div
          className="mt-0.5 shrink-0 rounded p-1"
          style={{ background: `${accentColor}18`, color: accentColor }}
        >
          <NodeIcon name={data.icon} size={14} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-[11px] font-semibold leading-tight text-white truncate">
            {data.label}
          </div>
          {data.description && (
            <div className="text-[10px] text-gray-500 mt-0.5 leading-tight line-clamp-2">
              {data.description}
            </div>
          )}
          {data.metadata && Object.keys(data.metadata).length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {Object.entries(data.metadata)
                .filter(([, v]) => v)
                .slice(0, 3)
                .map(([k, v]) => (
                  <span
                    key={k}
                    className="text-[9px] px-1.5 py-0.5 rounded font-mono"
                    style={{ background: `${accentColor}15`, color: `${accentColor}cc`, border: `1px solid ${accentColor}22` }}
                  >
                    {v}
                  </span>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export const NcxNode = memo(NcxNodeComponent)
