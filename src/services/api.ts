// Mock API service - replace with actual Python backend endpoints

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const apiService = {
  // Upload document and get initial analysis
  uploadDocument: async (file: File): Promise<ApiResponse<any>> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      success: true,
      data: {
        documentId: `doc_${Date.now()}`,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadTime: new Date().toISOString(),
        preview: `Mock content preview for ${file.name}. This document contains procurement requirements including vendor management, purchase order workflows, and invoice processing automation.`
      }
    };
  },

  // Generate TRD from uploaded document
  generateTRD: async (documentId: string): Promise<ApiResponse<any>> => {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const { MOCK_TRD_RESULT } = await import('@/constants/mockData');
    
    return {
      success: true,
      data: {
        trdId: `trd_${Date.now()}`,
        ...MOCK_TRD_RESULT
      }
    };
  },

  // Generate ER Diagram from TRD
  generateERDiagram: async (trdId: string): Promise<ApiResponse<any>> => {
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const { MOCK_ER_NODES, MOCK_ER_EDGES, MOCK_EXCLUDED_FEATURES } = await import('@/constants/mockData');
    
    return {
      success: true,
      data: {
        diagramId: `diagram_${Date.now()}`,
        nodes: MOCK_ER_NODES,
        edges: MOCK_ER_EDGES,
        excludedFeatures: MOCK_EXCLUDED_FEATURES
      }
    };
  },

  // Update excluded features with PRD/TRD details
  updateExcludedFeatures: async (features: any[]): Promise<ApiResponse<any>> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      data: {
        updatedFeatures: features,
        message: 'Excluded features updated successfully'
      }
    };
  },

  // Finalize project and generate exports
  finalizeProject: async (projectData: any): Promise<ApiResponse<any>> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      success: true,
      data: {
        projectId: `project_${Date.now()}`,
        exportUrls: {
          trdPdf: '/exports/trd-document.pdf',
          erDiagramPng: '/exports/er-diagram.png',
          erDiagramJson: '/exports/er-diagram.json'
        }
      }
    };
  }
};