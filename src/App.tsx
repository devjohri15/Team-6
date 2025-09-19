import { ThemeProvider } from 'next-themes';
import { Layout } from '@/components/layout/Layout';
import { ChatWindow } from '@/components/chatbot/ChatWindow';
import { DocumentViewer } from '@/components/document/DocumentViewer';
import { DiagramViewer } from '@/components/diagram/DiagramViewer';
import { ExcludedFeaturesModal } from '@/components/modals/ExcludedFeaturesModal';
// import { SuccessScreen } from '@/components/screens/SuccessScreen';
import { useAppState } from '@/hooks/useAppState';
import { Toaster } from '@/components/ui/sonner';
import { apiService } from '@/services/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const {
    currentFlow,
    setCurrentFlow,
    flowData,
    updateFlowData,
    messages,
    addMessage,
    addSystemMessage,
    isModalOpen,
    setIsModalOpen,
    isLoading,
    handleFileUpload,
    generateERDiagram,
    selectNode,
  } = useAppState();

  const handleSendMessage = (content: string) => {
    addMessage({ type: 'user', content });
    
    // Simulate assistant response for general queries
    setTimeout(() => {
      if (content.toLowerCase().includes('diagram') || content.toLowerCase().includes('er')) {
        // This will be handled by generateERDiagram
        return;
      }
      
      addSystemMessage('I understand. How else can I help you with your procurement requirements?');
    }, 1000);
  };

  const handleCancelModal = () => {
    setIsModalOpen(false);
    setCurrentFlow('excluded-features');
    addSystemMessage('Let me help you review the excluded features. You can add PRD and TRD details for each one to potentially include them in future phases.');
  };

  const handleMoveForward = () => {
    setIsModalOpen(false);
    setCurrentFlow('move-forward');
    addSystemMessage('Perfect! The ER diagram has been confirmed. Your technical requirements are now complete and ready for implementation. Finalizing project documentation...');

    // Simulate finalization process
    setTimeout(() => {
      addSystemMessage('✅ Project documentation finalized successfully!');
      setCurrentFlow('success');
    }, 2000);
  };

  const handleUpdateFeatures = (features: any[]) => {
    updateFlowData({ excludedFeatures: features });
    addSystemMessage('✅ Excluded features have been updated with additional details.');
  };

  const handleStartOver = () => {
    setCurrentFlow('chatbot');
    updateFlowData({
      uploadedDocument: undefined,
      trdResult: undefined,
      erDiagram: undefined,
      excludedFeatures: [],
      selectedNode: undefined
    });
    addSystemMessage('Welcome back! I\'m ready to help you with a new procurement analysis.');
  };

  const handleDownloadTRD = async () => {
    try {
      toast.success('TRD document download started');
      // In real implementation, this would trigger actual download
      console.log('Downloading TRD PDF...');
    } catch (error) {
      toast.error('Failed to download TRD document');
    }
  };

  const handleDownloadDiagram = async () => {
    try {
      toast.success('ER diagram download started');
      // In real implementation, this would export the ReactFlow diagram as PNG
      console.log('Downloading ER diagram PNG...');
    } catch (error) {
      toast.error('Failed to download ER diagram');
    }
  };

  const handleExportJSON = async () => {
    try {
      const exportData = {
        flowData,
        timestamp: new Date().toISOString()
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json'
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `procurement-analysis-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast.success('Project data exported successfully');
    } catch (error) {
      toast.error('Failed to export project data');
    }
  };

  const renderRightPanel = () => {
    switch (currentFlow) {
      case 'er-diagram':
        return (
          <DiagramViewer 
            nodes={flowData.erDiagram?.nodes || []} 
            edges={flowData.erDiagram?.edges || []}
            onNodeClick={selectNode}
          />
        );
      case 'success':
        return null;
      default:
        return (
          <DocumentViewer 
            flowData={flowData}
            selectedNode={flowData.selectedNode}
          />
        );
    }
  };

  // if (currentFlow === 'success') {
  //   return (
  //     <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  //       <Layout>
  //         <SuccessScreen 
  //           onStartOver={handleStartOver}
  //           onDownloadTRD={handleDownloadTRD}
  //           onDownloadDiagram={handleDownloadDiagram}
  //           onExportJSON={handleExportJSON}
  //         />
  //       </Layout>
  //       <Toaster />
  //     </ThemeProvider>
  //   );
  // }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Layout>
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentFlow}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-8rem)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Left Panel - Chat */}
            <div className="">
              <ChatWindow
                messages={messages}
                onSendMessage={handleSendMessage}
                onFileUpload={handleFileUpload}
                onGenerateERDiagram={generateERDiagram}
                isLoading={isLoading}
              />
            </div>

            {/* Right Panel - Document/Diagram Viewer */}
            <div className="order-1 lg:order-2">
              {renderRightPanel()}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Modal */}
        <ExcludedFeaturesModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          excludedFeatures={flowData.excludedFeatures}
          onCancel={handleCancelModal}
          onMoveForward={handleMoveForward}
          onUpdateFeatures={handleUpdateFeatures}
        />
      </Layout>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;