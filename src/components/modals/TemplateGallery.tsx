import { X } from 'lucide-react'
import { useStore } from '@/store'
import { TEMPLATES } from '@/data/templates'
import { NodeIcon } from '@/components/nodes/NodeIcon'

export function TemplateGallery() {
  const isOpen = useStore((s) => s.isTemplateGalleryOpen)
  const setOpen = useStore((s) => s.setTemplateGalleryOpen)
  const loadDiagram = useStore((s) => s.loadDiagram)

  if (!isOpen) return null

  const handleLoad = (tpl: (typeof TEMPLATES)[0]) => {
    loadDiagram(tpl)
    setOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative bg-[#111] border border-white/10 rounded-2xl shadow-2xl w-[720px] max-w-[95vw] max-h-[85vh] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="text-[15px] font-bold text-white">Templates</h2>
            <p className="text-[12px] text-gray-500 mt-0.5">Start from a pre-built architecture</p>
          </div>
          <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/5 text-gray-500 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Grid */}
        <div className="overflow-y-auto p-6 grid grid-cols-2 gap-4">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.meta.id}
              onClick={() => handleLoad(tpl)}
              className="text-left p-4 rounded-xl border border-white/10 hover:border-[#76b900]/50 bg-white/5 hover:bg-[#76b900]/5 transition-all group"
            >
              {/* Mini preview */}
              <div className="h-28 rounded-lg bg-[#0a0a0a] border border-white/5 mb-3 flex items-center justify-center overflow-hidden relative">
                <div className="flex gap-2 flex-wrap justify-center px-3">
                  {tpl.nodes.filter(n => n.type === 'ncxNode').slice(0, 6).map((n) => {
                    const data = n.data as { icon?: string; colorToken?: string; label?: string }
                    const colors: Record<string, string> = { gpu: '#76b900', k8s: '#0099ff', nim: '#aa00ff', inference: '#00ccaa', monitoring: '#ff4488', network: '#6060ff', security: '#ff6600', storage: '#ffcc00', default: '#555' }
                    const color = colors[data.colorToken ?? 'default'] ?? '#555'
                    return (
                      <div key={n.id} className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px]"
                        style={{ background: `${color}18`, border: `1px solid ${color}33`, color }}>
                        <NodeIcon name={data.icon ?? 'Box'} size={9} />
                        <span className="truncate max-w-[60px]">{data.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="text-[13px] font-semibold text-white group-hover:text-[#76b900] transition-colors">
                {tpl.meta.title}
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">
                {tpl.meta.description}
              </div>
              <div className="flex gap-1 mt-2 flex-wrap">
                {tpl.meta.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-gray-600">
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
