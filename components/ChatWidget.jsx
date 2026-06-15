'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(prev => !prev)}
        aria-label={isOpen ? 'Close chat' : 'Open chat assistant'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        style={{ backgroundColor: '#C1502E' }}
      >
        {isOpen ? (
          <svg width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16"/>
            <line x1="16" y1="4" x2="4" y2="16"/>
          </svg>
        ) : (
          <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
      </button>

      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden"
          style={{ width: '360px', height: '520px', backgroundColor: '#F7F1E4', border: '1px solid #D3C9B2' }}
        >
          <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: '#1E2A30' }}>
            <div>
              <p className="font-bold text-sm" style={{ color: '#F7F1E4', fontFamily: 'Oswald, sans-serif', letterSpacing: '0.05em' }}>
                WAYFINDER
              </p>
              <p className="text-xs" style={{ color: '#9EAE9F' }}>Waypoint travel assistant</p>
            </div>
            <button
              onClick={clearChat}
              className="text-xs px-2 py-1 rounded opacity-60 hover:opacity-100 transition-opacity"
              style={{ color: '#F7F1E4', border: '1px solid rgba(247,241,228,0.3)' }}
            >
              Clear
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className="max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed"
                  style={
                    msg.role === 'user'
                      ? { backgroundColor: '#C1502E', color: '#F7F1E4', borderBottomRightRadius: '4px' }
                      : msg.error
                      ? { backgroundColor: '#FDE8E0', color: '#8B2500', borderBottomLeftRadius: '4px' }
                      : { backgroundColor: '#FFFFFF', color: '#1E2A30', borderBottomLeftRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }
                  }
                >
                  {msg.content}
                  {msg.source && (
                    <span className="block mt-1 text-right" style={{ fontSize: '10px', opacity: 0.5 }}>
                      via {msg.source}
                    </span>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-4 py-3" style={{ backgroundColor: '#FFFFFF', borderBottomLeftRadius: '4px' }}>
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <span
                        key={i}
                        className="block w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: '#9EAE9F',
                          animation: `bounce 1s ease-in-out ${i * 0.15}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {[
                'Where should I go for 5 days?',
                'Tell me about Kyoto',
                'How does the planner work?',
              ].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="text-xs px-3 py-1.5 rounded-full transition-colors"
                  style={{ backgroundColor: '#EDE8DE', color: '#1E2A30', border: '1px solid #C9B99A' }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div className="px-3 pb-3 pt-1">
            <div
              className="flex items-end gap-2 rounded-xl px-3 py-2"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #C9B99A' }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about destinations, itineraries…"
                rows={1}
                disabled={isLoading}
                className="flex-1 resize-none bg-transparent text-sm outline-none"
                style={{ color: '#1E2A30', maxHeight: '80px', lineHeight: '1.5' }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-opacity disabled:opacity-30"
                style={{ backgroundColor: '#C1502E' }}
                aria-label="Send message"
              >
                <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
            <p className="text-center mt-1" style={{ fontSize: '10px', color: '#9EAE9F' }}>
              Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </>
  );
}