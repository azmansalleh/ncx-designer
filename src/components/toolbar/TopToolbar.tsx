import {
  LayoutTemplate, Save, Download, Grid, Magnet,
  PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen,
  Maximize2, Minimize2, Plus, Settings, Upload, Layers
} from 'lucide-react'
import { useStore } from '@/store'
import { useReactFlow } from '@xyflow/react'
import { downloadBlob } from '@/lib/utils'
import { exportLibraryAsYaml, exportLibraryAsJson } from '@/lib/libraryLoader'
import { useState } from 'react'

export function TopToolbar() {
  const {
    nodes, edges,
    isSidebarOpen, toggleSidebar,
    isInspectorOpen, toggleInspector,
    isGridVisible, setGridVisible,
    isSnapToGrid, setSnapToGrid,
    isPresentationMode, setPresentationMode,
    setTemplateGalleryOpen, setDiagramSettingsOpen,
    setLibraryManagerOpen,
    savedDiagrams, activeDiagramId, saveDiagram,
    library,
  } = useStore()

  const reactFlow = useReactFlow()
  const [exportOpen, setExportOpen] = useState(false)

  const activeMeta = activeDiagramId ? savedDiagrams[activeDiagramId]?.meta : null

  const handleSave = () => {
    saveDiagram(
      { id: activeDiagramId ?? undefined, title: activeMeta?.title ?? 'Untitled' },
      nodes, edges, reactFlow.getViewport(),
    )
  }

  const handleExportJson = () => {
    const data = { nodes, edges, viewport: reactFlow.getViewport() }
    downloadBlob(JSON.stringify(data, null, 2), 'diagram.json', 'application/json')
    setExportOpen(false)
  }

  const handleExportLibraryYaml = () => {
    downloadBlob(exportLibraryAsYaml(library), 'ncx-library.yaml', 'text/yaml')
    setExportOpen(false)
  }

  const handleExportLibraryJson = () => {
    downloadBlob(exportLibraryAsJson(library), 'ncx-library.json', 'application/json')
    setExportOpen(false)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target?.result as string)
        if (json.nodes && json.edges) {
          useStore.getState().loadDiagram({ meta: { id: '', title: 'Imported', description: '', createdAt: '', updatedAt: '', version: 1, tags: [] }, ...json })
        }
      } catch {
        alert('Invalid diagram file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="h-11 flex items-center justify-between px-3 bg-[#0d0d0d] border-b border-white/5 shrink-0">
      {/* Left: brand + diagram title */}
      <div className="flex items-center gap-3 min-w-0">
        {/* NVIDIA-style logo mark */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-5 h-5 bg-[#76b900] rounded-sm flex items-center justify-center">
            <span className="text-black text-[9px] font-black">N</span>
          </div>
          <span className="text-[12px] font-bold text-white hidden sm:block">NCX Designer</span>
        </div>

        <div className="w-px h-5 bg-white/10 hidden sm:block" />

        {/* Diagram title */}
        <button
          onClick={() => setDiagramSettingsOpen(true)}
          className="text-[12px] text-gray-400 hover:text-white transition-colors truncate max-w-[200px] flex items-center gap-1.5"
          title="Diagram settings"
        >
          <Layers size={12} className="shrink-0 text-gray-600" />
          <span className="truncate">{activeMeta?.title ?? 'Untitled Diagram'}</span>
        </button>
      </div>

      {/* Center: actions */}
      <div className="flex items-center gap-1">
        <ToolBtn icon={<LayoutTemplate size={14} />} label="Templates" onClick={() => setTemplateGalleryOpen(true)} />
        <ToolBtn icon={<Save size={14} />} label="Save (Ctrl+S)" onClick={handleSave} accent />
        <ToolBtn icon={<Plus size={14} />} label="New diagram" onClick={() => setDiagramSettingsOpen(true)} />

        {/* Import */}
        <label className="toolbar-btn" title="Import diagram JSON">
          <Upload size={14} />
          <input type="file" accept=".json" onChange={handleImport} className="sr-only" />
        </label>

        {/* Export dropdown */}
        <div className="relative">
          <ToolBtn icon={<Download size={14} />} label="Export" onClick={() => setExportOpen(!exportOpen)} />
          {exportOpen && (
            <div className="absolute top-8 right-0 bg-[#161616] border border-white/10 rounded-lg shadow-2xl z-50 min-w-[180px] overflow-hidden">
              <MenuItem onClick={handleExportJson}>Diagram as JSON</MenuItem>
              <div className="h-px bg-white/5 my-0.5" />
              <MenuItem onClick={handleExportLibraryYaml}>Library as YAML</MenuItem>
              <MenuItem onClick={handleExportLibraryJson}>Library as JSON</MenuItem>
            </div>
          )}
        </div>
      </div>

      {/* Right: view controls */}
      <div className="flex items-center gap-1">
        <ToolToggle icon={<Grid size={14} />} label="Grid" active={isGridVisible} onClick={() => setGridVisible(!isGridVisible)} />
        <ToolToggle icon={<Magnet size={14} />} label="Snap" active={isSnapToGrid} onClick={() => setSnapToGrid(!isSnapToGrid)} />

        <div className="w-px h-4 bg-white/10 mx-1" />

        <ToolToggle
          icon={isSidebarOpen ? <PanelLeftClose size={14} /> : <PanelLeftOpen size={14} />}
          label="Sidebar"
          active={isSidebarOpen}
          onClick={toggleSidebar}
        />
        <ToolToggle
          icon={isInspectorOpen ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
          label="Inspector"
          active={isInspectorOpen}
          onClick={toggleInspector}
        />

        <div className="w-px h-4 bg-white/10 mx-1" />

        <ToolToggle
          icon={isPresentationMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          label="Presentation mode"
          active={isPresentationMode}
          onClick={() => setPresentationMode(!isPresentationMode)}
        />

        <ToolBtn icon={<Settings size={14} />} label="Library manager" onClick={() => setLibraryManagerOpen(true)} />
      </div>
    </div>
  )
}

function ToolBtn({ icon, label, onClick, accent }: { icon: React.ReactNode; label: string; onClick: () => void; accent?: boolean }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`toolbar-btn ${accent ? 'text-[#76b900] hover:bg-[#76b900]/10' : ''}`}
    >
      {icon}
    </button>
  )
}

function ToolToggle({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`toolbar-btn ${active ? 'text-[#76b900] bg-[#76b900]/10' : ''}`}
    >
      {icon}
    </button>
  )
}

function MenuItem({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-2 text-[12px] text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
    >
      {children}
    </button>
  )
}
