import { memo } from 'react'
import { NodeResizer } from '@xyflow/react'
import type { NodeProps } from '@xyflow/react'
import type { NcxNodeData } from '@/types/node.types'
import { NodeIcon } from './NodeIcon'
import { getTokenColor } from '@/lib/utils'
import { useStore } from '@/store'

const LAYER_BG: Record<string, string> = {
  infrastructure: 'rgba(118,185,0,0.04)',
  platform: 'rgba(0,153,255,0.04)',
  software: 'rgba(170,0,255,0.04)',
  applications: 'rgba(0,204,170,0.04)',
  none: 'rgba(85,85,102,0.04)',
}

function LayerGroupNodeComponent({ id, selected }: NodeProps) {
  const node = useStore((s) => s.nodes.find((n) => n.id === id))
  if (!node) return null
  const data = node.data as NcxNodeData
  const accentColor = getTokenColor(data.colorToken)
  const bg = LAYER_BG[data.layer] ?? LAYER_BG.none

  return (
    <div
      className="rounded-xl border w-full h-full"
      style={{
        background: bg,
        borderColor: selected ? accentColor : `${accentColor}33`,
        borderWidth: 1,
        borderStyle: 'dashed',
      }}
    >
      <NodeResizer
        isVisible={selected as boolean | undefined}
        minWidth={200}
        minHeight={100}
        lineStyle={{ borderColor: accentColor, borderStyle: 'dashed' }}
        handleStyle={{ background: accentColor, border: '2px solid #0a0a0a' }}
      />

      <div
        className="absolute top-0 left-0 right-0 flex items-center gap-2 px-3 py-1.5 rounded-t-xl"
        style={{ background: `${accentColor}15`, borderBottom: `1px solid ${accentColor}22` }}
      >
        <NodeIcon name={data.icon} size={12} style={{ color: accentColor }} />
        <span
          className="text-[10px] font-bold uppercase tracking-widest"
          style={{ color: accentColor }}
        >
          {data.label}
        </span>
      </div>
    </div>
  )
}

export const LayerGroupNode = memo(LayerGroupNodeComponent)
