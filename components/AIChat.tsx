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
      text: "Hi! I'm Amey's portfolio assistant. Ask me about his campaigns, Power BI/Tableau dashboards, or Antigravity AI workflows.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const responseText = await chatWithAmeyAI(userText);
      setMessages((prev) => [...prev, { role: 'model', text: responseText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: 'Connection interrupted. Please try again or email Amey directly.',
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[90vw] max-w-[360px] h-[500px] bg-surface border border-line rounded-3xl shadow-[0_20px_50px_-12px_rgba(24,23,21,0.18)] flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 bg-canvas border-b border-line flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-soft text-amber-deep flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-ink uppercase tracking-[0.14em]">
                    Portfolio Assistant
                  </h3>
                  <p className="text-[11px] text-subtle">
                    Powered by Gemini when configured
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-stone flex items-center justify-center text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-canvas/40">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`flex gap-2.5 max-w-[88%] ${
                      msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center ${
                        msg.role === 'user'
                          ? 'bg-ink text-canvas'
                          : 'bg-teal-soft text-teal-deep'
                      }`}
                    >
                      {msg.role === 'user' ? <User size={13} /> : <Bot size={13} />}
                    </div>
                    <div
                      className={`px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl ${
                        msg.role === 'user'
                          ? 'bg-ink text-canvas rounded-tr-sm'
                          : 'bg-surface border border-line text-ink rounded-tl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="text-xs text-subtle pl-9">Thinking...</div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3.5 bg-surface border-t border-line flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about skills, dashboards, AI..."
                className="flex-1 rounded-full bg-canvas border border-line px-4 py-2.5 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-amber-deep"
              />
              <button
                type="button"
                aria-label="Send message"
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-full bg-ink text-canvas flex items-center justify-center disabled:opacity-35 hover:bg-amber-deep transition-colors cursor-pointer shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-ink text-canvas shadow-[0_10px_30px_-8px_rgba(24,23,21,0.35)] flex items-center justify-center hover:bg-amber-deep transition-colors cursor-pointer"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </motion.button>
    </div>
  );
};