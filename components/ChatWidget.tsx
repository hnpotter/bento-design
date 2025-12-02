import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello! I'm Bolt. How can I help you build today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await sendMessageToGemini(messages, userMsg.text);

    const botMsg: ChatMessage = {
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="neu-flat w-[90vw] md:w-96 h-[550px] rounded-[2rem] flex flex-col overflow-hidden mb-6 animate-in slide-in-from-bottom-10 fade-in duration-300 relative bg-[#E0E5EC]">
          
          {/* Header */}
          <div className="p-5 flex justify-between items-center border-b border-slate-300/50 bg-[#E0E5EC] z-10">
            <div className="flex items-center space-x-4">
              <div className="neu-pressed w-10 h-10 rounded-full flex items-center justify-center text-blue-500 relative">
                <Bot size={20} />
                <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#E0E5EC]"></span>
              </div>
              <div>
                <h3 className="font-extrabold text-slate-700">Bolt AI</h3>
                <span className="text-xs font-bold text-slate-400">Construction Expert</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="neu-flat-sm w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-red-500 active:shadow-inner transition-all"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-[#E0E5EC] scrollbar-hide">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] p-4 text-sm font-medium leading-relaxed ${
                    msg.role === 'user' 
                      ? 'neu-flat bg-blue-500/10 text-blue-800 rounded-2xl rounded-tr-none border border-blue-100' 
                      : 'neu-pressed bg-[#E0E5EC] text-slate-600 rounded-2xl rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="neu-pressed px-4 py-3 rounded-2xl rounded-tl-none flex items-center space-x-2">
                  <Loader2 size={16} className="animate-spin text-blue-500" />
                  <span className="text-xs font-bold text-slate-400">Analyzing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-5 border-t border-slate-300/50 bg-[#E0E5EC]">
            <div className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 neu-pressed rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 placeholder-slate-400 outline-none focus:ring-1 focus:ring-blue-400/50 bg-[#E0E5EC]"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="neu-flat w-12 h-12 rounded-xl flex items-center justify-center text-blue-600 hover:text-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="neu-flat w-16 h-16 rounded-full flex items-center justify-center text-blue-600 hover:text-blue-700 transition-all duration-300 hover:scale-105 active:scale-95 z-50 group"
      >
        <div className="absolute inset-0 rounded-full border border-white/40"></div>
        {isOpen ? <X size={28} /> : <MessageCircle size={28} className="group-hover:animate-pulse" />}
      </button>
    </div>
  );
};

export default ChatWidget;