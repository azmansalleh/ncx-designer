import type { Diagram } from '@/types/diagram.types'

const now = new Date().toISOString()

export const TEMPLATES: Diagram[] = [
  {
    meta: {
      id: 'tpl-ncx-inference',
      title: 'NCX Inference Stack',
      description: 'H100 GPU cluster → KAI Scheduler → Dynamo → NIM LLM service',
      createdAt: now,
      updatedAt: now,
      version: 1,
      tags: ['inference', 'nim', 'ncx'],
    },
    viewport: { x: 0, y: 0, zoom: 0.8 },
    nodes: [
      // Infrastructure layer
      {
        id: 'lg-infra', type: 'layerGroup', position: { x: 20, y: 20 }, width: 880, height: 160,
        data: { label: 'Infrastructure', category: 'layer-group', layer: 'infrastructure', icon: 'Server', colorToken: 'gpu', isLayerGroup: true },
        style: { zIndex: -1 },
      },
      {
        id: 'gpu1', type: 'ncxNode', position: { x: 60, y: 60 }, width: 200, height: 90,
        data: { label: 'GPU Node — H100 ×8', category: 'gpu-h100', layer: 'infrastructure', icon: 'Cpu', colorToken: 'gpu', description: 'NVIDIA H100 SXM5', metadata: { gpuModel: 'H100', gpuCount: '8', memory: '80GB HBM3' } },
      },
      {
        id: 'gpu2', type: 'ncxNode', position: { x: 290, y: 60 }, width: 200, height: 90,
        data: { label: 'GPU Node — H100 ×8', category: 'gpu-h100', layer: 'infrastructure', icon: 'Cpu', colorToken: 'gpu', description: 'NVIDIA H100 SXM5', metadata: { gpuModel: 'H100', gpuCount: '8', memory: '80GB HBM3' } },
      },
      {
        id: 'ib1', type: 'ncxNode', position: { x: 520, y: 60 }, width: 200, height: 90,
        data: { label: 'InfiniBand Fabric', category: 'infiniband-fabric', layer: 'infrastructure', icon: 'Network', colorToken: 'network', description: 'NVIDIA Quantum-2', metadata: { bandwidth: '400Gb/s', topology: 'Fat-Tree' } },
      },
      // Platform layer
      {
        id: 'lg-platform', type: 'layerGroup', position: { x: 20, y: 210 }, width: 880, height: 160,
        data: { label: 'Platform', category: 'layer-group', layer: 'platform', icon: 'Layers', colorToken: 'k8s', isLayerGroup: true },
        style: { zIndex: -1 },
      },
      {
        id: 'k8s1', type: 'ncxNode', position: { x: 60, y: 255 }, width: 200, height: 90,
        data: { label: 'Kubernetes Cluster', category: 'k8s-cluster', layer: 'platform', icon: 'Boxes', colorToken: 'k8s', metadata: { version: '1.31', nodeCount: '10' } },
      },
      {
        id: 'kai1', type: 'ncxNode', position: { x: 290, y: 255 }, width: 200, height: 90,
        data: { label: 'KAI Scheduler', category: 'kai-scheduler', layer: 'platform', icon: 'Zap', colorToken: 'gpu', description: 'GPU-aware batch scheduler', metadata: { queuePolicy: 'Fairshare', fractionalGPU: 'true' } },
      },
      {
        id: 'gpuop1', type: 'ncxNode', position: { x: 520, y: 255 }, width: 200, height: 90,
        data: { label: 'GPU Operator', category: 'gpu-operator', layer: 'platform', icon: 'Settings2', colorToken: 'gpu', metadata: { migEnabled: 'false' } },
      },
      // Software layer
      {
        id: 'lg-software', type: 'layerGroup', position: { x: 20, y: 400 }, width: 880, height: 160,
        data: { label: 'Software', category: 'layer-group', layer: 'software', icon: 'Code2', colorToken: 'nim', isLayerGroup: true },
        style: { zIndex: -1 },
      },
      {
        id: 'dynamo1', type: 'ncxNode', position: { x: 60, y: 445 }, width: 200, height: 90,
        data: { label: 'NVIDIA Dynamo', category: 'dynamo', layer: 'software', icon: 'GitBranch', colorToken: 'nim', description: 'Distributed inference router', metadata: { routingMode: 'round-robin' } },
      },
      {
        id: 'grove1', type: 'ncxNode', position: { x: 290, y: 445 }, width: 200, height: 90,
        data: { label: 'Grove', category: 'grove', layer: 'software', icon: 'TrendingUp', colorToken: 'nim', description: 'Auto-scaling engine', metadata: { minReplicas: '1', maxReplicas: '10' } },
      },
      {
        id: 'nvs1', type: 'ncxNode', position: { x: 520, y: 445 }, width: 200, height: 90,
        data: { label: 'NVSentinel', category: 'nvsentinel', layer: 'software', icon: 'ShieldCheck', colorToken: 'monitoring', description: 'GPU observability' },
      },
      // Applications layer
      {
        id: 'lg-apps', type: 'layerGroup', position: { x: 20, y: 590 }, width: 880, height: 160,
        data: { label: 'Applications', category: 'layer-group', layer: 'applications', icon: 'Rocket', colorToken: 'inference', isLayerGroup: true },
        style: { zIndex: -1 },
      },
      {
        id: 'nim1', type: 'ncxNode', position: { x: 60, y: 635 }, width: 200, height: 90,
        data: { label: 'NIM — LLM', category: 'nim-llm', layer: 'applications', icon: 'MessageSquare', colorToken: 'nim', description: 'LLM inference endpoint', metadata: { modelName: 'llama-3-8b', endpointType: 'REST' } },
      },
      {
        id: 'nim2', type: 'ncxNode', position: { x: 290, y: 635 }, width: 200, height: 90,
        data: { label: 'NIM — Embedding', category: 'nim-embedding', layer: 'applications', icon: 'Braces', colorToken: 'nim', description: 'Embedding endpoint', metadata: { modelName: 'nv-embed-v2', endpointType: 'REST' } },
      },
      {
        id: 'rag1', type: 'ncxNode', position: { x: 520, y: 635 }, width: 200, height: 90,
        data: { label: 'RAG Pipeline', category: 'rag-pipeline', layer: 'applications', icon: 'Search', colorToken: 'inference', description: 'Retrieval-augmented generation' },
      },
    ],
    edges: [
      { id: 'e1', source: 'gpu1', target: 'ib1', type: 'ncxEdge', data: { category: 'network', label: 'NVLink' } },
      { id: 'e2', source: 'gpu2', target: 'ib1', type: 'ncxEdge', data: { category: 'network', label: 'NVLink' } },
      { id: 'e3', source: 'k8s1', target: 'kai1', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'e4', source: 'kai1', target: 'gpuop1', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'e5', source: 'kai1', target: 'dynamo1', type: 'ncxEdge', data: { category: 'data-flow', label: 'GPU allocation' } },
      { id: 'e6', source: 'dynamo1', target: 'grove1', type: 'ncxEdge', data: { category: 'control-plane', label: 'scale signals' } },
      { id: 'e7', source: 'dynamo1', target: 'nim1', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e8', source: 'dynamo1', target: 'nim2', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e9', source: 'nim2', target: 'rag1', type: 'ncxEdge', data: { category: 'data-flow', label: 'embeddings', animated: true } },
      { id: 'e10', source: 'nvs1', target: 'k8s1', type: 'ncxEdge', data: { category: 'control-plane', label: 'metrics' } },
    ],
  },
  {
    meta: {
      id: 'tpl-kai-scheduler',
      title: 'KAI Scheduler — Multi-Tenant',
      description: 'Multi-namespace GPU quota management with KAI Scheduler',
      createdAt: now,
      updatedAt: now,
      version: 1,
      tags: ['kai', 'scheduler', 'multi-tenant'],
    },
    viewport: { x: 0, y: 0, zoom: 0.9 },
    nodes: [
      {
        id: 'kai', type: 'ncxNode', position: { x: 340, y: 40 }, width: 220, height: 100,
        data: { label: 'KAI Scheduler', category: 'kai-scheduler', layer: 'platform', icon: 'Zap', colorToken: 'gpu', description: 'GPU-aware batch scheduler', metadata: { queuePolicy: 'Fairshare', fractionalGPU: 'true' } },
      },
      {
        id: 'ns-team-a', type: 'ncxNode', position: { x: 60, y: 200 }, width: 200, height: 85,
        data: { label: 'Namespace: team-a', category: 'k8s-namespace', layer: 'platform', icon: 'FolderOpen', colorToken: 'k8s', metadata: { gpuQuota: '16', priority: 'high' } },
      },
      {
        id: 'ns-team-b', type: 'ncxNode', position: { x: 290, y: 200 }, width: 200, height: 85,
        data: { label: 'Namespace: team-b', category: 'k8s-namespace', layer: 'platform', icon: 'FolderOpen', colorToken: 'k8s', metadata: { gpuQuota: '8', priority: 'medium' } },
      },
      {
        id: 'ns-team-c', type: 'ncxNode', position: { x: 520, y: 200 }, width: 200, height: 85,
        data: { label: 'Namespace: team-c', category: 'k8s-namespace', layer: 'platform', icon: 'FolderOpen', colorToken: 'k8s', metadata: { gpuQuota: '4', priority: 'low' } },
      },
      {
        id: 'job-a1', type: 'ncxNode', position: { x: 60, y: 340 }, width: 200, height: 85,
        data: { label: 'Training Job A', category: 'training-job', layer: 'applications', icon: 'Dumbbell', colorToken: 'gpu', metadata: { gpuRequest: '8', framework: 'PyTorch' } },
      },
      {
        id: 'job-b1', type: 'ncxNode', position: { x: 290, y: 340 }, width: 200, height: 85,
        data: { label: 'Inference Deploy B', category: 'inference-deployment', layer: 'applications', icon: 'Rocket', colorToken: 'inference', metadata: { gpuRequest: '4', replicas: '2' } },
      },
      {
        id: 'gpu-pool', type: 'ncxNode', position: { x: 340, y: 470 }, width: 220, height: 100,
        data: { label: 'GPU Pool (H100 ×32)', category: 'gpu-h100', layer: 'infrastructure', icon: 'Cpu', colorToken: 'gpu', metadata: { gpuModel: 'H100', gpuCount: '32', nodeCount: '4' } },
      },
      {
        id: 'nvs', type: 'ncxNode', position: { x: 620, y: 340 }, width: 190, height: 85,
        data: { label: 'NVSentinel', category: 'nvsentinel', layer: 'software', icon: 'ShieldCheck', colorToken: 'monitoring', description: 'GPU health monitoring' },
      },
    ],
    edges: [
      { id: 'e1', source: 'kai', target: 'ns-team-a', type: 'ncxEdge', data: { category: 'control-plane', label: 'quota' } },
      { id: 'e2', source: 'kai', target: 'ns-team-b', type: 'ncxEdge', data: { category: 'control-plane', label: 'quota' } },
      { id: 'e3', source: 'kai', target: 'ns-team-c', type: 'ncxEdge', data: { category: 'control-plane', label: 'quota' } },
      { id: 'e4', source: 'ns-team-a', target: 'job-a1', type: 'ncxEdge', data: { category: 'dependency' } },
      { id: 'e5', source: 'ns-team-b', target: 'job-b1', type: 'ncxEdge', data: { category: 'dependency' } },
      { id: 'e6', source: 'kai', target: 'gpu-pool', type: 'ncxEdge', data: { category: 'data-flow', label: 'schedules to', animated: true } },
      { id: 'e7', source: 'nvs', target: 'gpu-pool', type: 'ncxEdge', data: { category: 'control-plane', label: 'monitors' } },
    ],
  },
  {
    meta: {
      id: 'tpl-nim-stack',
      title: 'NIM Microservices Stack',
      description: 'NVCF → multiple NIM endpoints behind Ingress with Grove auto-scaling',
      createdAt: now,
      updatedAt: now,
      version: 1,
      tags: ['nim', 'microservices', 'nvcf'],
    },
    viewport: { x: 0, y: 0, zoom: 0.85 },
    nodes: [
      {
        id: 'ingress', type: 'ncxNode', position: { x: 360, y: 30 }, width: 200, height: 85,
        data: { label: 'Ingress Controller', category: 'ingress-controller', layer: 'platform', icon: 'ArrowRightLeft', colorToken: 'network', metadata: { class: 'nginx', tlsEnabled: 'true' } },
      },
      {
        id: 'nvcf', type: 'ncxNode', position: { x: 360, y: 165 }, width: 200, height: 85,
        data: { label: 'NVCF', category: 'nvcf', layer: 'software', icon: 'Cloud', colorToken: 'nim', description: 'Serverless GPU functions', metadata: { scalingPolicy: 'auto' } },
      },
      {
        id: 'grove', type: 'ncxNode', position: { x: 620, y: 165 }, width: 190, height: 85,
        data: { label: 'Grove', category: 'grove', layer: 'software', icon: 'TrendingUp', colorToken: 'nim', metadata: { minReplicas: '1', maxReplicas: '8' } },
      },
      {
        id: 'nim-llm', type: 'ncxNode', position: { x: 60, y: 310 }, width: 200, height: 90,
        data: { label: 'NIM — Llama 3', category: 'nim-llm', layer: 'applications', icon: 'MessageSquare', colorToken: 'nim', metadata: { modelName: 'llama-3-70b', endpointType: 'REST' } },
      },
      {
        id: 'nim-vision', type: 'ncxNode', position: { x: 290, y: 310 }, width: 200, height: 90,
        data: { label: 'NIM — Vision', category: 'nim-vision', layer: 'applications', icon: 'Eye', colorToken: 'nim', metadata: { modelName: 'vila', endpointType: 'REST' } },
      },
      {
        id: 'nim-embed', type: 'ncxNode', position: { x: 520, y: 310 }, width: 200, height: 90,
        data: { label: 'NIM — Embedding', category: 'nim-embedding', layer: 'applications', icon: 'Braces', colorToken: 'nim', metadata: { modelName: 'nv-embed-v2' } },
      },
      {
        id: 'nim-rerank', type: 'ncxNode', position: { x: 750, y: 310 }, width: 200, height: 90,
        data: { label: 'NIM — Reranker', category: 'nim-rerank', layer: 'applications', icon: 'ArrowUpDown', colorToken: 'nim', metadata: { modelName: 'nv-rerank-v1' } },
      },
      {
        id: 'prom', type: 'ncxNode', position: { x: 60, y: 460 }, width: 180, height: 80,
        data: { label: 'Prometheus', category: 'prometheus', layer: 'software', icon: 'BarChart2', colorToken: 'monitoring', metadata: { scrapeInterval: '15s' } },
      },
      {
        id: 'grafana', type: 'ncxNode', position: { x: 270, y: 460 }, width: 180, height: 80,
        data: { label: 'Grafana', category: 'grafana', layer: 'software', icon: 'LineChart', colorToken: 'monitoring' },
      },
    ],
    edges: [
      { id: 'e1', source: 'ingress', target: 'nvcf', type: 'ncxEdge', data: { category: 'api-call', label: 'HTTPS', animated: true } },
      { id: 'e2', source: 'nvcf', target: 'grove', type: 'ncxEdge', data: { category: 'control-plane', label: 'scale signals' } },
      { id: 'e3', source: 'nvcf', target: 'nim-llm', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e4', source: 'nvcf', target: 'nim-vision', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e5', source: 'nvcf', target: 'nim-embed', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e6', source: 'nvcf', target: 'nim-rerank', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'e7', source: 'prom', target: 'nim-llm', type: 'ncxEdge', data: { category: 'control-plane', label: 'scrape' } },
      { id: 'e8', source: 'prom', target: 'grafana', type: 'ncxEdge', data: { category: 'data-flow' } },
    ],
  },
  {
    meta: {
      id: 'tpl-full-factory',
      title: 'Full AI Factory',
      description: 'Complete 4-layer NVIDIA GPU AI Factory — all major NCX components',
      createdAt: now,
      updatedAt: now,
      version: 1,
      tags: ['full', 'ai-factory', 'ncx', 'presentation'],
    },
    viewport: { x: 0, y: 0, zoom: 0.65 },
    nodes: [
      // Layer bands
      { id: 'lg-i', type: 'layerGroup', position: { x: 20, y: 20 }, width: 1060, height: 160, data: { label: 'Infrastructure', category: 'layer-group', layer: 'infrastructure', icon: 'Server', colorToken: 'gpu', isLayerGroup: true }, style: { zIndex: -1 } },
      { id: 'lg-p', type: 'layerGroup', position: { x: 20, y: 210 }, width: 1060, height: 160, data: { label: 'Platform', category: 'layer-group', layer: 'platform', icon: 'Layers', colorToken: 'k8s', isLayerGroup: true }, style: { zIndex: -1 } },
      { id: 'lg-s', type: 'layerGroup', position: { x: 20, y: 400 }, width: 1060, height: 160, data: { label: 'Software', category: 'layer-group', layer: 'software', icon: 'Code2', colorToken: 'nim', isLayerGroup: true }, style: { zIndex: -1 } },
      { id: 'lg-a', type: 'layerGroup', position: { x: 20, y: 590 }, width: 1060, height: 160, data: { label: 'Applications', category: 'layer-group', layer: 'applications', icon: 'Rocket', colorToken: 'inference', isLayerGroup: true }, style: { zIndex: -1 } },
      // Infrastructure
      { id: 'gpu-a', type: 'ncxNode', position: { x: 60, y: 60 }, width: 190, height: 90, data: { label: 'H100 Node ×8', category: 'gpu-h100', layer: 'infrastructure', icon: 'Cpu', colorToken: 'gpu', metadata: { gpuModel: 'H100', gpuCount: '8' } } },
      { id: 'gpu-b', type: 'ncxNode', position: { x: 270, y: 60 }, width: 190, height: 90, data: { label: 'H100 Node ×8', category: 'gpu-h100', layer: 'infrastructure', icon: 'Cpu', colorToken: 'gpu', metadata: { gpuModel: 'H100', gpuCount: '8' } } },
      { id: 'ib', type: 'ncxNode', position: { x: 480, y: 60 }, width: 190, height: 90, data: { label: 'InfiniBand Fabric', category: 'infiniband-fabric', layer: 'infrastructure', icon: 'Network', colorToken: 'network', metadata: { bandwidth: '400Gb/s' } } },
      { id: 'dpf', type: 'ncxNode', position: { x: 690, y: 60 }, width: 190, height: 90, data: { label: 'BlueField DPU', category: 'bluefield-dpu', layer: 'infrastructure', icon: 'Shield', colorToken: 'security', metadata: { model: 'BlueField-3', dpuCount: '2' } } },
      { id: 'stor', type: 'ncxNode', position: { x: 895, y: 60 }, width: 160, height: 90, data: { label: 'WEKA Storage', category: 'gpfs', layer: 'infrastructure', icon: 'Database', colorToken: 'storage', metadata: { vendor: 'WEKA' } } },
      // Platform
      { id: 'k8s', type: 'ncxNode', position: { x: 60, y: 255 }, width: 190, height: 85, data: { label: 'Kubernetes', category: 'k8s-cluster', layer: 'platform', icon: 'Boxes', colorToken: 'k8s', metadata: { version: '1.31', nodeCount: '12' } } },
      { id: 'kai', type: 'ncxNode', position: { x: 270, y: 255 }, width: 190, height: 85, data: { label: 'KAI Scheduler', category: 'kai-scheduler', layer: 'platform', icon: 'Zap', colorToken: 'gpu', metadata: { queuePolicy: 'Fairshare' } } },
      { id: 'gop', type: 'ncxNode', position: { x: 480, y: 255 }, width: 190, height: 85, data: { label: 'GPU Operator', category: 'gpu-operator', layer: 'platform', icon: 'Settings2', colorToken: 'gpu' } },
      { id: 'nop', type: 'ncxNode', position: { x: 690, y: 255 }, width: 190, height: 85, data: { label: 'Network Operator', category: 'network-operator', layer: 'platform', icon: 'Network', colorToken: 'network' } },
      { id: 'doca', type: 'ncxNode', position: { x: 895, y: 255 }, width: 160, height: 85, data: { label: 'DOCA Platform', category: 'doca-platform', layer: 'platform', icon: 'Layers', colorToken: 'security' } },
      // Software
      { id: 'nvcf', type: 'ncxNode', position: { x: 60, y: 445 }, width: 180, height: 80, data: { label: 'NVCF', category: 'nvcf', layer: 'software', icon: 'Cloud', colorToken: 'nim', metadata: { scalingPolicy: 'auto' } } },
      { id: 'dyn', type: 'ncxNode', position: { x: 260, y: 445 }, width: 180, height: 80, data: { label: 'Dynamo', category: 'dynamo', layer: 'software', icon: 'GitBranch', colorToken: 'nim', metadata: { routingMode: 'round-robin' } } },
      { id: 'grv', type: 'ncxNode', position: { x: 460, y: 445 }, width: 180, height: 80, data: { label: 'Grove', category: 'grove', layer: 'software', icon: 'TrendingUp', colorToken: 'nim' } },
      { id: 'nvs', type: 'ncxNode', position: { x: 660, y: 445 }, width: 180, height: 80, data: { label: 'NVSentinel', category: 'nvsentinel', layer: 'software', icon: 'ShieldCheck', colorToken: 'monitoring' } },
      { id: 'fleet', type: 'ncxNode', position: { x: 860, y: 445 }, width: 190, height: 80, data: { label: 'Fleet Intelligence', category: 'fleet-intelligence', layer: 'software', icon: 'Radar', colorToken: 'monitoring' } },
      // Applications
      { id: 'nim-l', type: 'ncxNode', position: { x: 60, y: 635 }, width: 190, height: 85, data: { label: 'NIM — LLM', category: 'nim-llm', layer: 'applications', icon: 'MessageSquare', colorToken: 'nim', metadata: { modelName: 'llama-3-70b' } } },
      { id: 'nim-e', type: 'ncxNode', position: { x: 270, y: 635 }, width: 190, height: 85, data: { label: 'NIM — Embedding', category: 'nim-embedding', layer: 'applications', icon: 'Braces', colorToken: 'nim' } },
      { id: 'rag', type: 'ncxNode', position: { x: 480, y: 635 }, width: 190, height: 85, data: { label: 'RAG Pipeline', category: 'rag-pipeline', layer: 'applications', icon: 'Search', colorToken: 'inference' } },
      { id: 'train', type: 'ncxNode', position: { x: 690, y: 635 }, width: 190, height: 85, data: { label: 'Training Job', category: 'training-job', layer: 'applications', icon: 'Dumbbell', colorToken: 'gpu', metadata: { framework: 'PyTorch', gpuRequest: '16' } } },
    ],
    edges: [
      { id: 'fa-e1', source: 'gpu-a', target: 'ib', type: 'ncxEdge', data: { category: 'network', label: 'NVLink' } },
      { id: 'fa-e2', source: 'gpu-b', target: 'ib', type: 'ncxEdge', data: { category: 'network', label: 'NVLink' } },
      { id: 'fa-e3', source: 'dpf', target: 'doca', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'fa-e4', source: 'k8s', target: 'kai', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'fa-e5', source: 'k8s', target: 'gop', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'fa-e6', source: 'k8s', target: 'nop', type: 'ncxEdge', data: { category: 'control-plane' } },
      { id: 'fa-e7', source: 'kai', target: 'nvcf', type: 'ncxEdge', data: { category: 'data-flow', label: 'GPU allocation' } },
      { id: 'fa-e8', source: 'nvcf', target: 'dyn', type: 'ncxEdge', data: { category: 'api-call', label: 'route', animated: true } },
      { id: 'fa-e9', source: 'dyn', target: 'grv', type: 'ncxEdge', data: { category: 'control-plane', label: 'scale' } },
      { id: 'fa-e10', source: 'dyn', target: 'nim-l', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'fa-e11', source: 'dyn', target: 'nim-e', type: 'ncxEdge', data: { category: 'api-call', label: 'gRPC', animated: true } },
      { id: 'fa-e12', source: 'nim-e', target: 'rag', type: 'ncxEdge', data: { category: 'data-flow', label: 'embeddings', animated: true } },
      { id: 'fa-e13', source: 'nvs', target: 'fleet', type: 'ncxEdge', data: { category: 'data-flow', label: 'telemetry' } },
      { id: 'fa-e14', source: 'kai', target: 'train', type: 'ncxEdge', data: { category: 'data-flow', label: 'schedule' } },
    ],
  },
]
