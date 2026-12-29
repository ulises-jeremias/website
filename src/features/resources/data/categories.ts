import type { ResourceCategory, ResourceCategoryMeta } from '../types/index.js';

export const resourceCategories: readonly ResourceCategoryMeta[] = [
  {
    id: 'agentic-workflows',
    label: {
      en: 'Agentic Workflows',
      es: 'Flujos Agénticos',
    },
    shortDescription: {
      en: 'Multi-provider coding orchestration, permission modes, and portable skills.',
      es: 'Orquestación multi-proveedor, modos de permiso y habilidades portables.',
    },
    accent: '#f5a623',
  },
  {
    id: 'desktop-frameworks',
    label: {
      en: 'Desktop Frameworks',
      es: 'Frameworks de Escritorio',
    },
    shortDescription: {
      en: 'Reproducible WebView vs Chromium benchmarks and native binary packaging.',
      es: 'Benchmarks reproducibles de WebView frente a Chromium y empaquetado nativo.',
    },
    accent: '#ff7a45',
  },
  {
    id: 'mcp-architecture',
    label: {
      en: 'MCP & Context',
      es: 'MCP y Contexto',
    },
    shortDescription: {
      en: 'Fail-closed MCP servers, read/write splits, and strict context budgeting.',
      es: 'Servidores MCP fail-closed, separación lectura/escritura y presupuesto de contexto.',
    },
    accent: '#38bdf8',
  },
  {
    id: 'linux-workstations',
    label: {
      en: 'Linux Workstations',
      es: 'Estaciones Linux',
    },
    shortDescription: {
      en: 'Arch Linux, Hyprland, Quickshell, rootless Podman devboxes, and chezmoi.',
      es: 'Arch Linux, Hyprland, Quickshell, devboxes Podman rootless y chezmoi.',
    },
    accent: '#f2ac52',
  },
  {
    id: 'scientific-v',
    label: {
      en: 'Scientific V & Local AI',
      es: 'V Científico e IA Local',
    },
    shortDescription: {
      en: 'Native BLAS GEMM, strided tensors, SIMD portability, and local GGUF inference.',
      es: 'BLAS GEMM nativo, tensores con autograd, portabilidad SIMD e inferencia GGUF local.',
    },
    accent: '#36c9b8',
  },
] as const;

const categoryMap = new Map<ResourceCategory, ResourceCategoryMeta>(
  resourceCategories.map((category) => [category.id, category]),
);

export function getResourceCategoryMeta(id: ResourceCategory): ResourceCategoryMeta {
  return categoryMap.get(id) ?? resourceCategories[0];
}
