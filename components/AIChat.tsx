import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageSquare, Bot, User } from 'lucide-react';
import { chatWithAmeyAI } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hi! Ask me about Amey's campaigns, Godrej & Mahindra projects, BI dashboards, or Antigravity AI workflows.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const text = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setIsLoading(true);
    try {
      const reply = await chatWithAmeyAI(text);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Connection interrupted. Please email Amey directly.', isError: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[90vw] max-w-[340px] h-[440px] bg-white border border-line rounded-2xl shadow-[0_20px_50px_-14px_rgba(15,17,21,0.22)] flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 bg-canvas border-b border-line flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-ink text-white flex items-center justify-center">
                  <Bot size={14} />
                </div>
                <span className="text-xs font-semibold text-ink">AI Assistant</span>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-line/50 flex items-center justify-center text-secondary cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-white">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[88%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div
                      className={`w-6 h-6 rounded-md shrink-0 flex items-center justify-center ${
                        msg.role === 'user' ? 'bg-cobalt text-white' : 'bg-canvas text-ink border border-line'
                      }`}
                    >
                      {msg.role === 'user' ? <User size={11} /> : <Bot size={11} />}
                    </div>
                    <div
                      className={`px-3 py-2 text-xs leading-relaxed rounded-xl ${
                        msg.role === 'user'
                          ? 'bg-ink text-white rounded-tr-sm'
                          : 'bg-canvas text-ink border border-line rounded-tl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && <div className="text-[11px] text-muted pl-8">Thinking...</div>}
              <div ref={endRef} />
            </div>

            <div className="p-3 bg-canvas border-t border-line flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask a question..."
                className="flex-1 rounded-full bg-white border border-line px-3.5 py-2 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-cobalt"
              />
              <button
                type="button"
                aria-label="Send"
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center disabled:opacity-35 hover:bg-cobalt transition-colors cursor-pointer shrink-0"
              >
                <Send size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-ink text-white shadow-[0_12px_28px_-8px_rgba(15,17,21,0.4)] flex items-center justify-center hover:bg-cobalt transition-colors cursor-pointer"
      >
        {isOpen ? <X size={18} /> : <MessageSquare size={18} />}
      </button>
    </div>
  );
};