import { useState } from 'react'
import { X, Upload, Download } from 'lucide-react'
import { useStore } from '@/store'
import { NodeIcon } from '@/components/nodes/NodeIcon'
import { getTokenColor, downloadBlob, COLOR_TOKEN_MAP } from '@/lib/utils'
import { parseLibraryYaml, exportLibraryAsYaml } from '@/lib/libraryLoader'
import type { ColorToken } from '@/types/node.types'
import type { LibraryItem, LibraryCategory } from '@/types/library.types'

const ICONS = ['Box', 'Cpu', 'Server', 'Network', 'Database', 'Shield', 'Cloud', 'Zap', 'Layers', 'Settings2', 'Activity', 'Globe', 'Lock', 'Rocket', 'Sparkles', 'MessageSquare', 'Eye', 'Search', 'GitBranch', 'TrendingUp']
const LAYERS = ['infrastructure', 'platform', 'software', 'applications', 'none'] as const

export function LibraryManager() {
  const isOpen = useStore((s) => s.isLibraryManagerOpen)
  const setOpen = useStore((s) => s.setLibraryManagerOpen)
  const library = useStore((s) => s.library)
  const addCategory = useStore((s) => s.addCategory)
  const mergeLibrary = useStore((s) => s.mergeLibrary)
  const resetLibrary = useStore((s) => s.resetLibrary)

  const [activeTab, setActiveTab] = useState<'browse' | 'add-category' | 'add-item'>('browse')
  const [selectedCat, setSelectedCat] = useState<string | null>(null)

  // New category form
  const [newCatId, setNewCatId] = useState('')
  const [newCatLabel, setNewCatLabel] = useState('')
  const [newCatIcon, setNewCatIcon] = useState('Box')
  const [newCatLayer, setNewCatLayer] = useState<typeof LAYERS[number]>('software')

  // New item form
  const [newItem, setNewItem] = useState<Partial<LibraryItem>>({ icon: 'Box', colorToken: 'default', defaultWidth: 180, defaultHeight: 80 })
  const [newItemCat, setNewItemCat] = useState<string>(library.categories[0]?.id ?? '')

  if (!isOpen) return null

  const handleAddCategory = () => {
    if (!newCatId || !newCatLabel) return
    addCategory({ id: newCatId, label: newCatLabel, icon: newCatIcon, layer: newCatLayer, items: [] })
    setNewCatId(''); setNewCatLabel('')
    setActiveTab('browse')
  }

  const handleAddItem = () => {
    if (!newItem.label || !newItemCat) return
    const cats = library.categories.map((c) =>
      c.id === newItemCat
        ? { ...c, items: [...c.items, { id: `${Date.now()}`, ...newItem } as LibraryItem] }
        : c,
    )
    mergeLibrary({ ...library, categories: cats })
    setNewItem({ icon: 'Box', colorToken: 'default', defaultWidth: 180, defaultHeight: 80 })
    setActiveTab('browse')
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const text = ev.target?.result as string
        const parsed = parseLibraryYaml(text)
        mergeLibrary('categories' in parsed && Array.isArray(parsed.categories) ? parsed as Parameters<typeof mergeLibrary>[0] : { version: '1.0.0', categories: (parsed as { categories: LibraryCategory[] }).categories })
      } catch (err) {
        alert('Could not parse file: ' + String(err))
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative bg-[#111] border border-white/10 rounded-2xl shadow-2xl w-[680px] max-w-[95vw] max-h-[85vh] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="text-[14px] font-bold text-white">Component Library</h2>
            <p className="text-[11px] text-gray-500 mt-0.5">{library.categories.length} categories · {library.categories.reduce((a, c) => a + c.items.length, 0)} components</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Import */}
            <label className="toolbar-btn cursor-pointer" title="Import YAML/JSON">
              <Upload size={14} />
              <input type="file" accept=".yaml,.yml,.json" onChange={handleImport} className="sr-only" />
            </label>
            {/* Export */}
            <button title="Export as YAML" onClick={() => downloadBlob(exportLibraryAsYaml(library), 'ncx-library.yaml', 'text/yaml')} className="toolbar-btn">
              <Download size={14} />
            </button>
            <button onClick={() => setOpen(false)} className="p-1 rounded hover:bg-white/5 text-gray-500 hover:text-white transition-colors">
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-5 pt-3 border-b border-white/5 pb-0">
          {(['browse', 'add-category', 'add-item'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[11px] font-medium pb-2 px-1 border-b-2 transition-colors ${activeTab === tab ? 'border-[#76b900] text-[#76b900]' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab === 'browse' ? 'Browse' : tab === 'add-category' ? '+ Category' : '+ Component'}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {/* Browse */}
          {activeTab === 'browse' && (
            <div className="space-y-3">
              {library.categories.map((cat) => (
                <div key={cat.id} className="border border-white/5 rounded-xl overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors"
                    onClick={() => setSelectedCat(selectedCat === cat.id ? null : cat.id)}
                  >
                    <div className="flex items-center gap-2">
                      <NodeIcon name={cat.icon} size={13} style={{ color: getTokenColor(cat.items[0]?.colorToken ?? 'default') }} />
                      <span className="text-[12px] font-semibold text-gray-300">{cat.label}</span>
                      <span className="text-[10px] text-gray-700">{cat.items.length}</span>
                    </div>
                    <span className="text-[10px] text-gray-700 uppercase">{cat.layer}</span>
                  </button>
                  {selectedCat === cat.id && (
                    <div className="border-t border-white/5 px-2 py-2 grid grid-cols-2 gap-1">
                      {cat.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 transition-colors">
                          <div className="p-1 rounded shrink-0" style={{ background: `${getTokenColor(item.colorToken)}18`, color: getTokenColor(item.colorToken) }}>
                            <NodeIcon name={item.icon} size={11} />
                          </div>
                          <span className="text-[11px] text-gray-400 truncate">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={resetLibrary}
                className="text-[11px] text-gray-700 hover:text-red-400 transition-colors mt-2"
              >
                Reset to defaults
              </button>
            </div>
          )}

          {/* Add Category */}
          {activeTab === 'add-category' && (
            <div className="space-y-4 max-w-sm">
              <div>
                <label className="field-label block mb-1">Category ID</label>
                <input className="inspector-input w-full font-mono" value={newCatId} onChange={(e) => setNewCatId(e.target.value)} placeholder="my-category" />
              </div>
              <div>
                <label className="field-label block mb-1">Label</label>
                <input className="inspector-input w-full" value={newCatLabel} onChange={(e) => setNewCatLabel(e.target.value)} placeholder="My Category" />
              </div>
              <div>
                <label className="field-label block mb-1">Icon</label>
                <div className="flex flex-wrap gap-1.5">
                  {ICONS.map((ic) => (
                    <button key={ic} onClick={() => setNewCatIcon(ic)}
                      className={`p-1.5 rounded transition-colors ${newCatIcon === ic ? 'bg-[#76b900]/20 text-[#76b900]' : 'hover:bg-white/5 text-gray-500'}`}
                      title={ic}>
                      <NodeIcon name={ic} size={14} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label block mb-1">Layer</label>
                <select className="inspector-input w-full" value={newCatLayer} onChange={(e) => setNewCatLayer(e.target.value as typeof newCatLayer)}>
                  {LAYERS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <button onClick={handleAddCategory} className="w-full py-2 text-[12px] font-semibold rounded-lg bg-[#76b900] text-black hover:bg-[#8fd400] transition-colors">
                Add Category
              </button>
            </div>
          )}

          {/* Add Item */}
          {activeTab === 'add-item' && (
            <div className="space-y-4 max-w-sm">
              <div>
                <label className="field-label block mb-1">Category</label>
                <select className="inspector-input w-full" value={newItemCat} onChange={(e) => setNewItemCat(e.target.value)}>
                  {library.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label block mb-1">Label</label>
                <input className="inspector-input w-full" value={newItem.label ?? ''} onChange={(e) => setNewItem((p) => ({ ...p, label: e.target.value }))} placeholder="Component name" />
              </div>
              <div>
                <label className="field-label block mb-1">Description</label>
                <input className="inspector-input w-full" value={newItem.description ?? ''} onChange={(e) => setNewItem((p) => ({ ...p, description: e.target.value }))} placeholder="Optional" />
              </div>
              <div>
                <label className="field-label block mb-1">Icon</label>
                <div className="flex flex-wrap gap-1.5">
                  {ICONS.map((ic) => (
                    <button key={ic} onClick={() => setNewItem((p) => ({ ...p, icon: ic }))}
                      className={`p-1.5 rounded transition-colors ${newItem.icon === ic ? 'bg-[#76b900]/20 text-[#76b900]' : 'hover:bg-white/5 text-gray-500'}`}>
                      <NodeIcon name={ic} size={14} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label block mb-1">Color</label>
                <div className="flex gap-1.5 flex-wrap">
                  {(Object.keys(COLOR_TOKEN_MAP) as ColorToken[]).map((token) => (
                    <button key={token} onClick={() => setNewItem((p) => ({ ...p, colorToken: token }))}
                      className="w-5 h-5 rounded-full border-2 hover:scale-110 transition-transform"
                      style={{ background: COLOR_TOKEN_MAP[token], borderColor: newItem.colorToken === token ? '#fff' : 'transparent' }} />
                  ))}
                </div>
              </div>
              <button onClick={handleAddItem} className="w-full py-2 text-[12px] font-semibold rounded-lg bg-[#76b900] text-black hover:bg-[#8fd400] transition-colors">
                Add Component
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
