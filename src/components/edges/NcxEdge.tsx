import { memo } from 'react'
import {
  getBezierPath,
  EdgeLabelRenderer,
  BaseEdge,
  type EdgeProps,
} from '@xyflow/react'
import type { NcxEdgeData } from '@/types/edge.types'

const CATEGORY_COLORS: Record<string, string> = {
  'data-flow': '#76b900',
  network: '#6060ff',
  'api-call': '#00ccaa',
  'control-plane': '#ff9900',
  dependency: '#555566',
}

function NcxEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
  markerEnd,
}: EdgeProps) {
  const edgeData = data as NcxEdgeData | undefined
  const category = edgeData?.category ?? 'data-flow'
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.dependency
  const isAnimated = edgeData?.animated ?? false

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: selected ? '#fff' : color,
          strokeWidth: selected ? 2 : 1.5,
          strokeDasharray: isAnimated ? '6 3' : undefined,
          opacity: 0.85,
        }}
      />
      {/* Animated overlay */}
      {isAnimated && (
        <path
          d={edgePath}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeDasharray="6 3"
          strokeDashoffset={0}
          style={{ animation: 'dashdraw 1s linear infinite' }}
        />
      )}
      {edgeData?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
          >
            <span
              className="text-[10px] font-medium px-1.5 py-0.5 rounded"
              style={{
                background: '#111',
                border: `1px solid ${color}44`,
                color: color,
                whiteSpace: 'nowrap',
              }}
            >
              {edgeData.label}
            </span>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

export const NcxEdge = memo(NcxEdgeComponent)
