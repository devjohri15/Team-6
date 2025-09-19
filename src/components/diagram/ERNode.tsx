import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Database } from 'lucide-react';

interface ERNodeData {
  label: string;
  fields?: string[];
  description?: string;
}

export const ERNode = memo(({ data }: NodeProps<ERNodeData>) => {
  return (
    <>
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Card className="min-w-40 shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4" />
            <h3 className="font-semibold text-sm">{data.label}</h3>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {data.fields && (
            <div className="space-y-1">
              {data.fields.map((field, index) => (
                <div 
                  key={index} 
                  className={`text-xs p-1 rounded ${index === 0 ? 'bg-primary/10 font-medium' : 'text-muted-foreground'}`}
                >
                  {field}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </>
  );
});

ERNode.displayName = 'ERNode';