import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

export default function App() {
  // --- Theme Management ---
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  // --- Multi-Chat Management ---
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('chats');
    return saved ? JSON.parse(saved) : [{ id: 1, title: 'New Conversation', messages: [] }];
  });
  const [activeChatId, setActiveChatId] = useState(chats[0].id);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('chats', JSON.stringify(chats));
  }, [chats]);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];
  const messages = activeChat.messages;

  const handleSendMessage = async (content) => {
    const newUserMsg = { role: 'user', content };
    const history = [...messages]; 
    
    // Update local chat with user message
    setChats(prev => prev.map(chat => {
      if (chat.id === activeChatId) {
        // Auto-generate title from first message
        const newTitle = chat.messages.length === 0 ? content.slice(0, 30) + (content.length > 30 ? '...' : '') : chat.title;
        return { ...chat, title: newTitle, messages: [...chat.messages, newUserMsg] };
      }
      return chat;
    }));
    
    setIsTyping(true);

    try {
      const response = await fetch('http://127.0.0.1:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, previousMessages: history })
      });
      
      if (!response.ok) throw new Error('Network response error');

      const data = await response.json();
      setChats(prev => prev.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, { role: 'bot', content: data.reply || data.error }] };
        }
        return chat;
      }));
    } catch (error) {
      console.error('Failed to fetch from backend:', error);
      setChats(prev => prev.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, { role: 'bot', content: "Sorry, I am having trouble connecting to the backend server." }] };
        }
        return chat;
      }));
    } finally {
      setIsTyping(false);
    }
  };

  const onNewChat = () => {
    const newChat = { id: Date.now(), title: 'New Conversation', messages: [] };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const onDeleteChat = (id, e) => {
    e.stopPropagation(); // Prevent selecting the chat when deleting
    setChats(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (filtered.length === 0) {
        return [{ id: Date.now(), title: 'New Conversation', messages: [] }];
      }
      return filtered;
    });

    if (activeChatId === id) {
      setChats(prev => {
        setActiveChatId(prev[0].id);
        return prev;
      });
    }
  };

  const onSelectChat = (id) => {
    setActiveChatId(id);
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-gray-50 dark:bg-gray-950 relative font-sans transition-colors duration-300">
      
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40 dark:opacity-[0.15] pointer-events-none overflow-hidden blur-[100px] mix-blend-multiply dark:mix-blend-screen -z-10">
         <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-400 dark:bg-indigo-600 rounded-full animate-blob"></div>
         <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-400 dark:bg-fuchsia-600 rounded-full animate-blob animation-delay-2000"></div>
         <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-400 dark:bg-purple-800 rounded-full animate-blob animation-delay-4000"></div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={onSelectChat}
        onNewChat={onNewChat}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <ChatWindow 
        messages={messages} 
        onSendMessage={handleSendMessage} 
        isTyping={isTyping} 
        toggleSidebar={toggleSidebar}
      />
    </div>
  );
}
