import { defineConfig } from 'vite'

// Slidev v52 + Vite + Node 22 sometimes serves `lz-string` as raw CommonJS,
// breaking `import lz from 'lz-string'` inside the Slidev runtime (mermaid,
// magic-move, etc.). Explicitly add it to optimizeDeps so Vite pre-bundles it
// into a proper ESM module with a default export.
export default defineConfig({
  optimizeDeps: {
    include: [
      'lz-string',
    ],
  },
  ssr: {
    noExternal: ['lz-string'],
  },
})
