import { useRef, useEffect, useState } from 'react';
import { Bot, ChevronDown, PanelLeft } from 'lucide-react';
import MessageBubble from './MessageBubble';
import InputBox from './InputBox';

export default function ChatWindow({ messages, onSendMessage, isTyping, toggleSidebar }) {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    setShowScrollBottom(scrollHeight - scrollTop - clientHeight > 100);
  };

  return (
    <main className="flex-1 flex flex-col h-[100dvh] relative w-full pt-10 md:pt-0">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 glass z-20 absolute top-0 w-full left-0 border-b border-gray-200/50 dark:border-gray-800/50">
        <button className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white" onClick={toggleSidebar}>
          <PanelLeft size={24} />
        </button>
        <span className="font-semibold text-gray-800 dark:text-white">AI Assistant</span>
        <div className="w-6"></div>
      </div>

      {/* Chat Area */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto w-full custom-scrollbar relative px-4 md:px-8 py-6 mt-14 md:mt-0"
      >
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 pb-4">
          
          {messages.length === 0 ? (
            <div className="h-full min-h-[50vh] flex flex-col items-center justify-center text-center animate-message mt-20 md:mt-10">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-indigo-500/20 transform rotate-3 hover:rotate-6 transition-transform duration-500">
                <Bot size={40} className="text-white transform -rotate-3" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 tracking-tight">Hi, I'm AI Assistant.</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto text-[15px] leading-relaxed">
                Capabilities include conversational AI, coding help, creative writing, and data analysis. Start a conversation below!
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mt-8">
                {['Explain quantum computing', 'Write a React component', 'Plan a trip to Paris', 'Draft an email'].map((suggestion, idx) => (
                  <button 
                    key={idx}
                    onClick={() => onSendMessage(suggestion)}
                    className="p-3.5 rounded-xl glass hover:bg-white/40 dark:hover:bg-white/20 text-left text-sm text-gray-700 dark:text-gray-300 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} />
              ))}
              {isTyping && <MessageBubble isTyping={true} message={{ role: 'bot' }} />}
            </>
          )}

          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* Floating Scroll Button */}
      {showScrollBottom && (
        <div className="absolute bottom-[100px] left-0 right-0 flex justify-center z-20">
          <button 
            onClick={scrollToBottom}
            className="p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-full text-gray-500 dark:text-gray-400 shadow-lg hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-300 hover:scale-105"
          >
            <ChevronDown size={20} />
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="w-full relative shrink-0 -mt-2 bg-gradient-to-t from-gray-50 via-gray-50 dark:from-gray-950 dark:via-gray-950 to-transparent pb-2 md:pb-6 pt-4">
        <InputBox onSendMessage={onSendMessage} disabled={isTyping} />
      </div>
    </main>
  );
}
