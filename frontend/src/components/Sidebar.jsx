import { Plus, MessageSquare, PanelLeftClose, Sun, Moon, Trash2 } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar({ 
  isOpen, 
  toggleSidebar, 
  chats, 
  activeChatId, 
  onSelectChat, 
  onNewChat,
  onDeleteChat,
  theme,
  toggleTheme 
}) {
  return (
    <aside
      className={clsx(
        "fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out flex flex-col glass md:relative md:translate-x-0 border-r border-gray-200/50 dark:border-gray-800/50",
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      {/* Header */}
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-black text-sm tracking-tighter">AI</span>
          </div>
          <h1 className="text-base font-bold text-gray-900 dark:text-white">
            AI Assistant
          </h1>
        </div>
        <button className="md:hidden text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white" onClick={toggleSidebar}>
          <PanelLeftClose size={20} />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="px-4 py-2">
        <button 
          onClick={onNewChat}
          className="w-full py-2 px-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 font-medium text-sm hover:shadow-lg hover:-translate-y-0.5"
        >
          <Plus size={16} />
          New Chat
        </button>
      </div>

      {/* Recent Chats List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 custom-scrollbar">
        <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3 px-2 cursor-default">Recent chats</p>
        <div className="space-y-1">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={clsx(
                "w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all duration-200 flex items-center gap-3 group relative overflow-hidden",
                activeChatId === chat.id 
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold" 
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-200/50 dark:hover:bg-white/5"
              )}
            >
              <MessageSquare size={14} className={clsx("shrink-0 transition-colors", activeChatId === chat.id ? "text-blue-500" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300")} />
              <span className="truncate flex-1">{chat.title}</span>
              
              {/* Delete Button - Only visible on hover or if active */}
              <button
                onClick={(e) => onDeleteChat(chat.id, e)}
                className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-500 transition-all duration-200"
              >
                <Trash2 size={14} />
              </button>
              {activeChatId === chat.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer / Theme Toggle */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50">
        <button 
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-200/50 dark:hover:bg-white/5 transition-all duration-200"
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-100/80 dark:bg-gray-800/80 border border-black/5 dark:border-white/5">
            {theme === 'dark' ? <Sun size={14} className="text-yellow-500" /> : <Moon size={14} className="text-blue-500" />}
          </div>
          <span className="font-semibold">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </aside>
  );
}
