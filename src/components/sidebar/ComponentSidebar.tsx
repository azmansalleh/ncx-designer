import { useState } from 'react'
import { Search, ChevronDown, ChevronRight, Plus } from 'lucide-react'
import { useStore } from '@/store'
import { DraggableBlock } from './DraggableBlock'
import { NodeIcon } from '@/components/nodes/NodeIcon'
import { getTokenColor } from '@/lib/utils'
import type { LibraryCategory } from '@/types/library.types'

export function ComponentSidebar() {
  const library = useStore((s) => s.library)
  const setLibraryManagerOpen = useStore((s) => s.setLibraryManagerOpen)
  const [search, setSearch] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const toggle = (id: string) =>
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))

  const filterCategory = (cat: LibraryCategory) => {
    if (!search) return cat
    const q = search.toLowerCase()
    return {
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.tags?.some((t) => t.includes(q)),
      ),
    }
  }

  const filtered = library.categories
    .map(filterCategory)
    .filter((c) => c.items.length > 0)

  return (
    <div className="flex flex-col h-full bg-[#0d0d0d] border-r border-white/5">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 border-b border-white/5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
            Components
          </span>
          <button
            onClick={() => setLibraryManagerOpen(true)}
            className="p-1 rounded hover:bg-white/5 text-gray-600 hover:text-gray-300 transition-colors"
            title="Manage library"
          >
            <Plus size={13} />
          </button>
        </div>
        {/* Search */}
        <div className="relative">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
          <input
            type="text"
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-md text-[11px] pl-7 pr-2 py-1.5 text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-[#76b900]/50 transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto py-1">
        {filtered.length === 0 ? (
          <div className="text-[11px] text-gray-600 text-center py-6">No components found</div>
        ) : (
          filtered.map((cat) => {
            const isOpen = !collapsed[cat.id]
            const accentColor = cat.items[0] ? getTokenColor(cat.items[0].colorToken) : '#555'

            return (
              <div key={cat.id}>
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/5 transition-colors group"
                  onClick={() => toggle(cat.id)}
                >
                  <div style={{ color: accentColor }} className="opacity-70">
                    <NodeIcon name={cat.icon} size={12} />
                  </div>
                  <span className="flex-1 text-left text-[11px] font-semibold text-gray-400 group-hover:text-gray-200 uppercase tracking-wide transition-colors">
                    {cat.label}
                  </span>
                  <span className="text-[10px] text-gray-700 mr-1">{cat.items.length}</span>
                  {isOpen ? (
                    <ChevronDown size={11} className="text-gray-700" />
                  ) : (
                    <ChevronRight size={11} className="text-gray-700" />
                  )}
                </button>

                {isOpen && (
                  <div className="pb-1">
                    {cat.items.map((item) => (
                      <DraggableBlock key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Layer group shortcuts */}
      <div className="border-t border-white/5 px-3 py-2">
        <div className="text-[10px] text-gray-700 uppercase tracking-wider mb-1.5">Layer Bands</div>
        <div className="grid grid-cols-2 gap-1">
          {[
            { id: 'layer-infra', label: 'Infrastructure', layer: 'infrastructure', color: '#76b900' },
            { id: 'layer-platform', label: 'Platform', layer: 'platform', color: '#0099ff' },
            { id: 'layer-software', label: 'Software', layer: 'software', color: '#aa00ff' },
            { id: 'layer-apps', label: 'Applications', layer: 'applications', color: '#00ccaa' },
          ].map((l) => (
            <div
              key={l.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('application/ncx-layer', JSON.stringify(l))
                e.dataTransfer.effectAllowed = 'copy'
              }}
              className="text-[10px] font-medium px-2 py-1 rounded cursor-grab text-center truncate transition-colors hover:opacity-80"
              style={{
                background: `${l.color}18`,
                border: `1px dashed ${l.color}44`,
                color: l.color,
              }}
            >
              {l.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
