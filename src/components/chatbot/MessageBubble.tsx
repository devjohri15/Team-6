import { format } from 'date-fns';
import { User, Bot, Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.type === 'user';

  return (
    <div className={cn(
      "flex gap-3 mb-4",
      isUser ? "flex-row-reverse" : "flex-row"
    )}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
        isUser ? "bg-primary text-primary-foreground" : "bg-muted"
      )}>
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <Bot className="w-4 h-4" />
        )}
      </div>
      
      <div className={cn(
        "flex flex-col space-y-1 max-w-xs lg:max-w-md",
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "px-4 py-2 rounded-2xl",
          isUser 
            ? "bg-primary text-primary-foreground rounded-tr-md" 
            : "bg-muted rounded-tl-md"
        )}>
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          
          {message.fileAttachment && (
            <div className="mt-2 flex items-center space-x-2 text-xs opacity-80">
              <Paperclip className="w-3 h-3" />
              <span>{message.fileAttachment.name}</span>
            </div>
          )}
        </div>
        
        <span className="text-xs text-muted-foreground px-2">
          {format(message.timestamp, 'HH:mm')}
        </span>
      </div>
    </div>
  );
};