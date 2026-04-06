import yaml from 'js-yaml'
import type { ComponentLibrary, LibraryCategory } from '@/types/library.types'

// Import all YAML files as raw strings via Vite
import indexRaw from '@/data/library/_index.yaml?raw'
import infrastructureRaw from '@/data/library/infrastructure.yaml?raw'
import k8sPlatformRaw from '@/data/library/k8s-platform.yaml?raw'
import inferenceRaw from '@/data/library/inference.yaml?raw'
import observabilityRaw from '@/data/library/observability.yaml?raw'
import securityRaw from '@/data/library/security.yaml?raw'
import networkingRaw from '@/data/library/networking.yaml?raw'
import storageRaw from '@/data/library/storage.yaml?raw'
import applicationsRaw from '@/data/library/applications.yaml?raw'

const CATEGORY_MAP: Record<string, string> = {
  infrastructure: infrastructureRaw,
  'k8s-platform': k8sPlatformRaw,
  inference: inferenceRaw,
  observability: observabilityRaw,
  security: securityRaw,
  networking: networkingRaw,
  storage: storageRaw,
  applications: applicationsRaw,
}

interface IndexFile {
  version: string
  categories: string[]
}

export function loadComponentLibrary(): ComponentLibrary {
  const index = yaml.load(indexRaw) as IndexFile

  const categories: LibraryCategory[] = index.categories
    .map((id) => {
      const raw = CATEGORY_MAP[id]
      if (!raw) return null
      return yaml.load(raw) as LibraryCategory
    })
    .filter((c): c is LibraryCategory => c !== null)

  return { version: index.version, categories }
}

export function parseLibraryYaml(raw: string): ComponentLibrary | LibraryCategory {
  const parsed = yaml.load(raw) as Record<string, unknown>
  // Detect if it's a full library (has `categories` array of objects)
  // or a single category (has `items` array)
  if (Array.isArray(parsed.categories) && typeof parsed.categories[0] === 'object') {
    return parsed as unknown as ComponentLibrary
  }
  if (Array.isArray(parsed.items)) {
    return { version: '1.0.0', categories: [parsed as unknown as LibraryCategory] }
  }
  throw new Error('Unrecognized YAML structure')
}

export function mergeLibraries(base: ComponentLibrary, incoming: ComponentLibrary): ComponentLibrary {
  const categoryMap = new Map(base.categories.map((c) => [c.id, c]))
  for (const cat of incoming.categories) {
    if (categoryMap.has(cat.id)) {
      // Merge items, deduplicate by id
      const existing = categoryMap.get(cat.id)!
      const existingIds = new Set(existing.items.map((i) => i.id))
      const merged = {
        ...existing,
        items: [...existing.items, ...cat.items.filter((i) => !existingIds.has(i.id))],
      }
      categoryMap.set(cat.id, merged)
    } else {
      categoryMap.set(cat.id, cat)
    }
  }
  return { version: base.version, categories: Array.from(categoryMap.values()) }
}

export function exportLibraryAsYaml(library: ComponentLibrary): string {
  return yaml.dump(library, { lineWidth: 120, noRefs: true })
}

export function exportLibraryAsJson(library: ComponentLibrary): string {
  return JSON.stringify(library, null, 2)
}
