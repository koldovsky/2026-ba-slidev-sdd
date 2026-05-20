import { defineMermaidSetup } from '@slidev/types'

export default defineMermaidSetup(() => {
  return {
    theme: 'base',
    themeVariables: {
      primaryColor: '#e8f4f8',
      primaryTextColor: '#1e293b',
      primaryBorderColor: '#1e5f74',
      lineColor: '#64748b',
      secondaryColor: '#fef3c7',
      tertiaryColor: '#f8fafc',
    },
  }
})
