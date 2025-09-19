import { useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ERNode } from './ERNode';
import { ERDiagramNode, ERDiagramEdge } from '@/types';
import { motion } from 'framer-motion';

const nodeTypes = {
  default: ERNode,
};

interface DiagramViewerProps {
  nodes: ERDiagramNode[];
  edges: ERDiagramEdge[];
  onNodeClick?: (node: ERDiagramNode) => void;
}

export const DiagramViewer = ({ 
  nodes: initialNodes, 
  edges: initialEdges,
  onNodeClick 
}: DiagramViewerProps) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );
  
  const onNodeClickHandler = useCallback((event: React.MouseEvent, node: Node) => {
    onNodeClick?.(node as ERDiagramNode);
  }, [onNodeClick]);

  return (
    <motion.div 
      className="border rounded-lg h-full"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-4 border-b">
        <h2 className="font-semibold">Entity Relationship Diagram</h2>
        <p className="text-sm text-muted-foreground">
          System architecture visualization - Click nodes for details
        </p>
      </div>
      
      <div className="h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClickHandler}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          className="bg-background"
        >
          <Controls 
            showZoom={true}
            showFitView={true}
            showInteractive={true}
            position="top-left"
          />
          <MiniMap 
            nodeColor={(node: Node) => {
              return node.selected ? '#10B981' : '#3B82F6';
            }}
            className="bg-background border rounded"
            position="bottom-right"
          />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>
    </motion.div>
  );
};