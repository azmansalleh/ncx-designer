import type { LibraryItem } from '@/types/library.types'
import { NodeIcon } from '@/components/nodes/NodeIcon'
import { getTokenColor } from '@/lib/utils'

interface DraggableBlockProps {
  item: LibraryItem
}

export function DraggableBlock({ item }: DraggableBlockProps) {
  const accentColor = getTokenColor(item.colorToken)

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('application/ncx-node', JSON.stringify(item))
    e.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="flex items-center gap-2 px-2.5 py-2 rounded-md cursor-grab active:cursor-grabbing transition-colors hover:bg-white/5 select-none group"
      title={item.description}
    >
      <div
        className="shrink-0 rounded p-1"
        style={{ background: `${accentColor}18`, color: accentColor }}
      >
        <NodeIcon name={item.icon} size={13} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-medium text-gray-200 truncate group-hover:text-white transition-colors">
          {item.label}
        </div>
        {item.description && (
          <div className="text-[10px] text-gray-600 truncate">{item.description}</div>
        )}
      </div>
    </div>
  )
}
