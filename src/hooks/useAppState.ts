import { useState, useCallback } from "react";
import { FlowType, Message, FlowData } from "@/types";
import { apiService } from "@/services/api";

export const useAppState = () => {
  const [currentFlow, setCurrentFlow] = useState<FlowType>("chatbot");
  const [flowData, setFlowData] = useState<FlowData>({
    excludedFeatures: [],
  });
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your Procol AI Assistant. I can help you analyze BRDs, RFPs, and generate technical requirements. Please upload a document or start chatting.",
      timestamp: new Date(),
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = useCallback(
    (message: Omit<Message, "id" | "timestamp">) => {
      const newMessage: Message = {
        ...message,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMessage]);
    },
    []
  );

  const addSystemMessage = useCallback(
    (content: string) => {
      addMessage({
        type: "assistant",
        content,
      });
    },
    [addMessage]
  );

  const handleFileUpload = useCallback(
    async (file: File) => {
      setIsLoading(true);
      try {
        const reader = new FileReader();
        reader.onload = (event) => {
          console.log({ event });
          const textContent = event.target?.result;
          console.log({ textContent });
        };
        reader.readAsText(file);

        addMessage({
          type: "user",
          content: `Uploaded: ${file.name}`,
          fileAttachment: {
            name: file.name,
            type: file.type,
            url: URL.createObjectURL(file),
          },
        });

        addSystemMessage(
          `I've received your ${
            file.type.includes("pdf") ? "PDF" : "document"
          }. Let me analyze it and generate a Technical Requirements Document (TRD). This may take a moment...`
        );

        // Upload document
        const uploadResponse = await apiService.uploadDocument(file);
        if (uploadResponse.success && uploadResponse.data) {
          setFlowData((prev) => ({
            ...prev,
            uploadedDocument: uploadResponse.data,
          }));

          addSystemMessage(
            "✅ Document uploaded successfully. Analyzing content and generating TRD..."
          );

          // Generate TRD
          const trdResponse = await apiService.generateTRD(
            uploadResponse.data.documentId
          );
          if (trdResponse.success && trdResponse.data) {
            setFlowData((prev) => ({
              ...prev,
              trdResult: trdResponse.data,
            }));

            setCurrentFlow("trd-result");
            addSystemMessage(
              "✅ TRD generated successfully! You can see the technical requirements in the document viewer. Would you like me to create an Entity Relationship diagram to visualize the system architecture?"
            );
          }
        }
      } catch (error) {
        addSystemMessage(
          "❌ Sorry, there was an error processing your file. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [addMessage, addSystemMessage]
  );

  const generateERDiagram = useCallback(() => {
    if (!flowData.trdResult) return;

    setIsLoading(true);
    addSystemMessage("🔄 Generating Entity Relationship diagram...");

    apiService
      .generateERDiagram(flowData.trdResult.id)
      .then((response) => {
        if (response.success && response.data) {
          setFlowData((prev) => ({
            ...prev,
            erDiagram: {
              id: response.data.diagramId,
              nodes: response.data.nodes,
              edges: response.data.edges,
            },
            excludedFeatures: response.data.excludedFeatures,
          }));

          setCurrentFlow("er-diagram");
          addSystemMessage(
            "✅ ER diagram generated successfully! You can view the system architecture in the diagram panel."
          );

          // Show excluded features modal after a delay
          setTimeout(() => {
            setIsModalOpen(true);
          }, 1500);
        }
      })
      .catch(() => {
        addSystemMessage("❌ Error generating ER diagram. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [flowData.trdResult, addSystemMessage]);

  const updateFlowData = useCallback((updates: Partial<FlowData>) => {
    setFlowData((prev) => ({ ...prev, ...updates }));
  }, []);

  const selectNode = useCallback((node: any) => {
    setFlowData((prev) => ({
      ...prev,
      selectedNode: node,
    }));
  }, []);

  return {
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
  };
};
