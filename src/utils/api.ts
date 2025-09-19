// Placeholder API functions
export const api = {
  upload: async (file: File) => {
    // Placeholder for actual API call
    const formData = new FormData();
    formData.append('file', file);
    
    return fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
  },

  generateTRD: async (documentId: string) => {
    return fetch('/api/generate-trd', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ documentId }),
    });
  },

  generateERDiagram: async (trdId: string) => {
    return fetch('/api/generate-er-diagram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ trdId }),
    });
  },

  updateExcludedFeatures: async (features: string[]) => {
    return fetch('/api/excluded-features', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ excludedFeatures: features }),
    });
  },

  finalizeProject: async (projectData: any) => {
    return fetch('/api/finalize-project', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData),
    });
  },
};