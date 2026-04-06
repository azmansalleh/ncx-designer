import { ReactFlowProvider } from '@xyflow/react'
import { TopToolbar } from '@/components/toolbar/TopToolbar'
import { ComponentSidebar } from '@/components/sidebar/ComponentSidebar'
import { DiagramCanvas } from '@/components/canvas/DiagramCanvas'
import { InspectorPanel } from '@/components/inspector/InspectorPanel'
import { TemplateGallery } from '@/components/modals/TemplateGallery'
import { DiagramSettings } from '@/components/modals/DiagramSettings'
import { LibraryManager } from '@/components/modals/LibraryManager'
import { useStore } from '@/store'
import { useEffect } from 'react'

function AppShell() {
  const isSidebarOpen = useStore((s) => s.isSidebarOpen)
  const isInspectorOpen = useStore((s) => s.isInspectorOpen)
  const isPresentationMode = useStore((s) => s.isPresentationMode)
  const setTemplateGalleryOpen = useStore((s) => s.setTemplateGalleryOpen)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault()
        setTemplateGalleryOpen(true)
      }
      if (e.key === 'Escape' && isPresentationMode) {
        useStore.getState().setPresentationMode(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isPresentationMode, setTemplateGalleryOpen])

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0a0a0a] text-white">
      {!isPresentationMode && <TopToolbar />}

      <div className="flex flex-1 overflow-hidden">
        {!isPresentationMode && isSidebarOpen && (
          <div className="w-56 shrink-0 overflow-hidden">
            <ComponentSidebar />
          </div>
        )}

        <DiagramCanvas />

        {!isPresentationMode && isInspectorOpen && (
          <div className="w-56 shrink-0 overflow-hidden">
            <InspectorPanel />
          </div>
        )}
      </div>

      {isPresentationMode && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-black/80 border border-white/10 backdrop-blur-sm">
            <span className="text-[11px] text-gray-400">Presentation Mode</span>
            <button
              onClick={() => useStore.getState().setPresentationMode(false)}
              className="text-[11px] text-[#76b900] hover:text-white transition-colors"
            >
              Exit (Esc)
            </button>
          </div>
        </div>
      )}

      <TemplateGallery />
      <DiagramSettings />
      <LibraryManager />
    </div>
  )
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppShell />
    </ReactFlowProvider>
  )
}
