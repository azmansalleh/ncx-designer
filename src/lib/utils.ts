import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const COLOR_TOKEN_MAP: Record<string, string> = {
  gpu: '#76b900',
  k8s: '#0099ff',
  network: '#6060ff',
  storage: '#ffcc00',
  monitoring: '#ff4488',
  nim: '#aa00ff',
  security: '#ff6600',
  inference: '#00ccaa',
  default: '#555566',
}

export function getTokenColor(token: string): string {
  return COLOR_TOKEN_MAP[token] ?? COLOR_TOKEN_MAP.default
}

export function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
