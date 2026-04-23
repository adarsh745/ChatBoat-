    import { User, Bot } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import ReactMarkdown from 'react-markdown';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function MessageBubble({ message, isTyping }) {
  const isUser = message?.role === 'user';

  if (isTyping) {
    return (
      <div className="flex w-full justify-start animate-message">
        <div className="max-w-[80%] flex gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0 mt-1 shadow-sm">
             <Bot size={16} className="text-white" />
          </div>
            <div className="p-4 rounded-2xl rounded-tl-sm glass flex items-center gap-1.5 h-[52px]">
            <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 typing-dot"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 typing-dot"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 typing-dot"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex w-full animate-message", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("max-w-[85%] md:max-w-[75%] flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
        
        {/* Avatar */}
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-sm",
          isUser ? "bg-gray-200 dark:bg-gray-700" : "bg-gradient-to-br from-indigo-500 to-purple-500"
        )}>
          {isUser ? <User size={16} className="text-gray-600 dark:text-gray-300" /> : <Bot size={16} className="text-white" />}
        </div>
        
        {/* Chat Bubble */}
        <div className={cn(
          "px-5 py-3.5 rounded-2xl shadow-sm text-[15px] leading-relaxed prose dark:prose-invert prose-p:my-0 prose-headings:text-lg prose-headings:font-bold prose-headings:mt-2",
          isUser 
            ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-tr-sm" 
            : "glass text-gray-800 dark:text-gray-100 rounded-tl-sm"
        )}>
          {isUser ? (
            message.content
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )}
        </div>

      </div>
    </div>
  );
}
