import { ArrowUp } from 'lucide-react';
import { useState } from 'react';

export default function InputBox({ onSendMessage, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 z-10 transition-all">
      <form onSubmit={handleSubmit} className="relative flex items-center group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message AI Assistant..."
          disabled={disabled}
          className="w-full py-4 pl-6 pr-14 rounded-full glass text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 ease-in-out disabled:opacity-50 shadow-lg"
        />
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className="absolute right-2.5 p-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-110 disabled:opacity-50 disabled:hover:scale-100 shadow-md"
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </button>
      </form>
      <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-2 pb-2">
        AI Assistant can make mistakes. Consider verifying important information.
      </p>
    </div>
  );
}
