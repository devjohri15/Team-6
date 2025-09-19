import { useState, useRef, useEffect, useCallback } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageBubble } from './MessageBubble';
import { FileUpload } from './FileUpload';
import { Message } from '@/types';
import { motion } from 'framer-motion';
import { IoMdSend } from "react-icons/io";
import {Tooltip} from "antd"


interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  onFileUpload: (file: File) => void;
  onGenerateERDiagram?: () => void;
  isLoading?: boolean;
}

export const ChatWindow = ({ 
  messages, 
  onSendMessage, 
  onFileUpload,
  onGenerateERDiagram,
  isLoading = false
}: ChatWindowProps) => {
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue);
      setInputValue('');
      
      // Simulate assistant response
      setTimeout(() => {
        if (inputValue.toLowerCase().includes('diagram') || inputValue.toLowerCase().includes('er')) {
          onGenerateERDiagram?.();
        } else {
        }
      }, 1000);
    }
  };

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  }, [onFileUpload]);
  

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <motion.div 
      className="flex flex-col h-full border rounded-lg"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-4 border-b">
        <h2 className="font-semibold">Chat Assistant</h2>
        <p className="text-sm text-muted-foreground">
          Upload documents or ask questions about your procurement needs
        </p>
        {isLoading && (
          <div className="flex items-center mt-2 text-sm text-muted-foreground">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Processing...
          </div>
        )}
      </div>

      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {messages.length === 1 && (
            <div className="mt-6">
              <FileUpload 
                onFileUpload={onFileUpload}
                className="max-w-sm"
              />
            </div>
          )}
        </div>
      </ScrollArea>

      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex space-x-2 items-center justify-center">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
          />
          {/* //upload a file in txt format */}
          <Tooltip title="Upload a file in txt format">
            <label className="cursor-pointer">
            <Upload className="h-6 w-6" />
            <input
              type="file"
              className="hidden"
              accept=".txt"
              onChange={handleFileSelect}
            />
          </label>
          </Tooltip>
          {/* Send a message */}
          <Tooltip title="Send a message">
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <IoMdSend className="h-6 w-6"  />
            )}
          </Tooltip>
        </div>
      </form>
    </motion.div>
  );
};