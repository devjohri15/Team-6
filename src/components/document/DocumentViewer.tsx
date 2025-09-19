import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Clock, DollarSign, CheckCircle, Server, Database, Code, Cloud } from 'lucide-react';
import { FlowData } from '@/types';
import { motion } from 'framer-motion';

interface DocumentViewerProps {
  flowData: FlowData;
  selectedNode?: any;
}

export const DocumentViewer = ({ flowData, selectedNode }: DocumentViewerProps) => {
  if (selectedNode) {
    return (
      <motion.div 
        className="border rounded-lg h-full"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="p-4 border-b">
          <h2 className="font-semibold flex items-center">
            <Database className="w-4 h-4 mr-2" />
            Entity Details: {selectedNode.data.label}
          </h2>
        </div>
        
        <ScrollArea className="h-full p-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {selectedNode.data.description || 'No description available'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fields</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedNode.data.fields?.map((field: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <code className="text-sm font-mono">{field}</code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </motion.div>
    );
  }

  if (flowData.trdResult) {
    return (
      <motion.div 
        className="border rounded-lg h-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-4 border-b">
          <h2 className="font-semibold flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            Technical Requirements Document
          </h2>
        </div>
        
        <ScrollArea className="h-full p-4">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {flowData.trdResult.summary}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Key Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {flowData.trdResult.requirements.map((req, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-sm flex-1">{req}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* {flowData.trdResult.technicalSpecs && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Server className="w-4 h-4 mr-2" />
                    Technical Specifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center space-x-3">
                      <Server className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Architecture</p>
                        <p className="text-xs text-muted-foreground">{flowData.trdResult.technicalSpecs.architecture}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Database className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Database</p>
                        <p className="text-xs text-muted-foreground">{flowData.trdResult.technicalSpecs.database}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Code className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Frontend</p>
                        <p className="text-xs text-muted-foreground">{flowData.trdResult.technicalSpecs.frontend}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Cloud className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Deployment</p>
                        <p className="text-xs text-muted-foreground">{flowData.trdResult.technicalSpecs.deployment}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )} */}

            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="text-sm">
                    {flowData.trdResult.timeline}
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Budget Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="text-sm">
                    {flowData.trdResult.budget}
                  </Badge>
                </CardContent>
              </Card>
            </div> */}
          </div>
        </ScrollArea>
      </motion.div>
    );
  }

  if (flowData.uploadedDocument) {
    return (
      <motion.div 
        className="border rounded-lg h-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-4 border-b">
          <h2 className="font-semibold flex items-center">
            <FileText className="w-4 h-4 mr-2" />
            {flowData.uploadedDocument.name}
          </h2>
          <p className="text-sm text-muted-foreground">
            Uploaded {new Date(flowData.uploadedDocument.uploadTime).toLocaleString()}
          </p>
        </div>
        
        <ScrollArea className="h-full p-4">
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground leading-relaxed">
              {flowData.uploadedDocument.preview}
            </p>
          </div>
        </ScrollArea>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="border rounded-lg h-full flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <div>
          <h3 className="font-medium">No Document</h3>
          <p className="text-sm text-muted-foreground">
            Upload a document to view its content here
          </p>
        </div>
      </div>
    </motion.div>
  );
};