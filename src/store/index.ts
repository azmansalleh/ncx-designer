import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type Viewport,
} from '@xyflow/react'
import type { NcxNode } from '@/types/node.types'
import type { NcxEdge } from '@/types/edge.types'
import type { Diagram, DiagramMeta } from '@/types/diagram.types'
import type { ComponentLibrary, LibraryCategory } from '@/types/library.types'
import { loadComponentLibrary, mergeLibraries } from '@/lib/libraryLoader'
import { generateId } from '@/lib/utils'

// ─── Diagram Slice ────────────────────────────────────────────────────────────

interface DiagramState {
  nodes: NcxNode[]
  edges: NcxEdge[]
  viewport: Viewport
  onNodesChange: OnNodesChange<NcxNode>
  onEdgesChange: OnEdgesChange<NcxEdge>
  onConnect: OnConnect
  addNode: (node: NcxNode) => void
  updateNodeData: (id: string, patch: Partial<NcxNode['data']>) => void
  removeNodes: (ids: string[]) => void
  addEdge_: (edge: NcxEdge) => void
  updateEdgeData: (id: string, patch: Partial<NcxEdge['data']>) => void
  removeEdges: (ids: string[]) => void
  setViewport: (vp: Viewport) => void
  loadDiagram: (diagram: Diagram) => void
  clearCanvas: () => void
}

// ─── Library Slice ────────────────────────────────────────────────────────────

interface LibraryState {
  savedDiagrams: Record<string, Diagram>
  activeDiagramId: string | null
  saveDiagram: (meta: Partial<DiagramMeta>, nodes: NcxNode[], edges: NcxEdge[], viewport: Viewport) => string
  deleteDiagram: (id: string) => void
  setActiveDiagram: (id: string | null) => void
}

// ─── Component Library ───────────────────────────────────────────────────────

interface ComponentLibraryState {
  library: ComponentLibrary
  addCategory: (category: LibraryCategory) => void
  mergeLibrary: (incoming: ComponentLibrary) => void
  resetLibrary: () => void
}

// ─── UI Slice ─────────────────────────────────────────────────────────────────

interface UiState {
  isSidebarOpen: boolean
  isInspectorOpen: boolean
  isGridVisible: boolean
  isSnapToGrid: boolean
  isTemplateGalleryOpen: boolean
  isLibraryManagerOpen: boolean
  isPresentationMode: boolean
  isDiagramSettingsOpen: boolean
  selectedNodeIds: string[]
  selectedEdgeIds: string[]
  activeToolMode: 'select' | 'pan'
  toggleSidebar: () => void
  toggleInspector: () => void
  setGridVisible: (v: boolean) => void
  setSnapToGrid: (v: boolean) => void
  setTemplateGalleryOpen: (v: boolean) => void
  setLibraryManagerOpen: (v: boolean) => void
  setPresentationMode: (v: boolean) => void
  setDiagramSettingsOpen: (v: boolean) => void
  setSelection: (nodeIds: string[], edgeIds: string[]) => void
  setToolMode: (mode: 'select' | 'pan') => void
}

// ─── Combined Store ───────────────────────────────────────────────────────────

type AppStore = DiagramState & LibraryState & ComponentLibraryState & UiState

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // ── Diagram ──────────────────────────────────────────────────────────
      nodes: [],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },

      onNodesChange: (changes) =>
        set((s) => ({ nodes: applyNodeChanges(changes, s.nodes) as NcxNode[] })),

      onEdgesChange: (changes) =>
        set((s) => ({ edges: applyEdgeChanges(changes, s.edges) as NcxEdge[] })),

      onConnect: (connection) =>
        set((s) => ({
          edges: addEdge(
            {
              ...connection,
              type: 'ncxEdge',
              data: { category: 'data-flow', animated: false },
            } as NcxEdge,
            s.edges,
          ) as NcxEdge[],
        })),

      addNode: (node) => set((s) => ({ nodes: [...s.nodes, node] })),

      updateNodeData: (id, patch) =>
        set((s) => ({
          nodes: s.nodes.map((n) =>
            n.id === id ? { ...n, data: { ...n.data, ...patch } } : n,
          ),
        })),

      removeNodes: (ids) =>
        set((s) => ({
          nodes: s.nodes.filter((n) => !ids.includes(n.id)),
          edges: s.edges.filter((e) => !ids.includes(e.source) && !ids.includes(e.target)),
        })),

      addEdge_: (edge) => set((s) => ({ edges: [...s.edges, edge] })),

      updateEdgeData: (id, patch) =>
        set((s) => ({
          edges: s.edges.map((e) =>
            e.id === id ? { ...e, data: { ...e.data, ...patch } as NcxEdge['data'] } : e,
          ),
        })),

      removeEdges: (ids) =>
        set((s) => ({ edges: s.edges.filter((e) => !ids.includes(e.id)) })),

      setViewport: (viewport) => set({ viewport }),

      loadDiagram: (diagram) =>
        set({
          nodes: diagram.nodes,
          edges: diagram.edges,
          viewport: diagram.viewport,
        }),

      clearCanvas: () => set({ nodes: [], edges: [] }),

      // ── Library (saved diagrams) ──────────────────────────────────────────
      savedDiagrams: {},
      activeDiagramId: null,

      saveDiagram: (meta, nodes, edges, viewport) => {
        const id = meta.id ?? generateId()
        const now = new Date().toISOString()
        const existing = get().savedDiagrams[id]
        const diagram: Diagram = {
          meta: {
            id,
            title: meta.title ?? 'Untitled Diagram',
            description: meta.description,
            tags: meta.tags ?? [],
            createdAt: existing?.meta.createdAt ?? now,
            updatedAt: now,
            version: (existing?.meta.version ?? 0) + 1,
          },
          nodes,
          edges,
          viewport,
        }
        set((s) => ({
          savedDiagrams: { ...s.savedDiagrams, [id]: diagram },
          activeDiagramId: id,
        }))
        return id
      },

      deleteDiagram: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.savedDiagrams
          return {
            savedDiagrams: rest,
            activeDiagramId: s.activeDiagramId === id ? null : s.activeDiagramId,
          }
        }),

      setActiveDiagram: (id) => set({ activeDiagramId: id }),

      // ── Component Library ─────────────────────────────────────────────────
      library: loadComponentLibrary(),

      addCategory: (category) =>
        set((s) => ({
          library: {
            ...s.library,
            categories: [...s.library.categories, category],
          },
        })),

      mergeLibrary: (incoming) =>
        set((s) => ({ library: mergeLibraries(s.library, incoming) })),

      resetLibrary: () => set({ library: loadComponentLibrary() }),

      // ── UI ────────────────────────────────────────────────────────────────
      isSidebarOpen: true,
      isInspectorOpen: true,
      isGridVisible: true,
      isSnapToGrid: true,
      isTemplateGalleryOpen: false,
      isLibraryManagerOpen: false,
      isPresentationMode: false,
      isDiagramSettingsOpen: false,
      selectedNodeIds: [],
      selectedEdgeIds: [],
      activeToolMode: 'select',

      toggleSidebar: () => set((s) => ({ isSidebarOpen: !s.isSidebarOpen })),
      toggleInspector: () => set((s) => ({ isInspectorOpen: !s.isInspectorOpen })),
      setGridVisible: (v) => set({ isGridVisible: v }),
      setSnapToGrid: (v) => set({ isSnapToGrid: v }),
      setTemplateGalleryOpen: (v) => set({ isTemplateGalleryOpen: v }),
      setLibraryManagerOpen: (v) => set({ isLibraryManagerOpen: v }),
      setPresentationMode: (v) => set({ isPresentationMode: v }),
      setDiagramSettingsOpen: (v) => set({ isDiagramSettingsOpen: v }),
      setSelection: (nodeIds, edgeIds) =>
        set({ selectedNodeIds: nodeIds, selectedEdgeIds: edgeIds }),
      setToolMode: (mode) => set({ activeToolMode: mode }),
    }),
    {
      name: 'ncx-designer-storage',
      partialize: (s) => ({
        savedDiagrams: s.savedDiagrams,
        activeDiagramId: s.activeDiagramId,
        library: s.library,
      }),
    },
  ),
)
