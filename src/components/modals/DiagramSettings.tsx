import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useStore } from '@/store'
import { useReactFlow } from '@xyflow/react'

export function DiagramSettings() {
  const isOpen = useStore((s) => s.isDiagramSettingsOpen)
  const setOpen = useStore((s) => s.setDiagramSettingsOpen)
  const { savedDiagrams, activeDiagramId, saveDiagram, clearCanvas, setActiveDiagram, loadDiagram } = useStore()
  const reactFlow = useReactFlow()

  const activeMeta = activeDiagramId ? savedDiagrams[activeDiagramId]?.meta : null
  const [title, setTitle] = useState(activeMeta?.title ?? '')
  const [description, setDescription] = useState(activeMeta?.description ?? '')

  useEffect(() => {
    setTitle(activeMeta?.title ?? '')
    setDescription(activeMeta?.description ?? '')
  }, [activeDiagramId, isOpen])

  if (!isOpen) return null

  const handleSave = () => {
    const { nodes, edges } = useStore.getState()
    saveDiagram(
      { id: activeDiagramId ?? undefined, title, description },
      nodes, edges, reactFlow.getViewport(),
    )
    setOpen(false)
  }

  const handleNew = () => {
    clearCanvas()
    setActiveDiagram(null)
    setTitle('Untitled Diagram')
    setDescription('')
    setOpen(false)
  }

  const diagramList = Object.values(savedDiagrams)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative bg-[#111] border border-white/10 rounded-2xl shadow-2xl w-[480px] max-w-[95vw] animate-fade-in">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-[14px] font-bold text-white">Diagram Settings</h2>
          <button onClick={() => setOpen(false)} className="p-1 rounded hover:bg-white/5 text-gray-500 hover:text-white transition-colors">
            <X size={15} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="field-label block mb-1">Title</label>
            <input
              className="inspector-input w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Diagram title"
            />
          </div>
          <div>
            <label className="field-label block mb-1">Description</label>
            <textarea
              className="inspector-input w-full resize-none h-16"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button onClick={handleSave} className="flex-1 py-2 text-[12px] font-semibold rounded-lg bg-[#76b900] text-black hover:bg-[#8fd400] transition-colors">
              Save
            </button>
            <button onClick={handleNew} className="flex-1 py-2 text-[12px] rounded-lg border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
              New Diagram
            </button>
          </div>

          {/* Saved diagrams list */}
          {diagramList.length > 0 && (
            <div>
              <div className="field-label mb-2">Saved Diagrams</div>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {diagramList.map((d) => (
                  <div
                    key={d.meta.id}
                    className={`flex items-center justify-between px-2.5 py-2 rounded-lg cursor-pointer transition-colors ${d.meta.id === activeDiagramId ? 'bg-[#76b900]/10 border border-[#76b900]/20' : 'hover:bg-white/5'}`}
                    onClick={() => { loadDiagram(d); setActiveDiagram(d.meta.id); setOpen(false) }}
                  >
                    <div>
                      <div className="text-[12px] text-white">{d.meta.title}</div>
                      <div className="text-[10px] text-gray-600">{d.nodes.length} nodes · v{d.meta.version}</div>
                    </div>
                    {d.meta.id === activeDiagramId && (
                      <span className="text-[10px] text-[#76b900]">active</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
