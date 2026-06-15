'use client';

import { useState, useCallback } from 'react';

export function useChat() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm Wayfinder, your Waypoint travel assistant. Ask me about destinations, itinerary ideas, or how to use the trip planner.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return;

    const userMsg = {
      id: Date.now() + '-user',
      role: 'user',
      content: text.trim(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const history = messages
        .filter(m => m.id !== 'welcome')
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text.trim(), history }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || 'Request failed');
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + '-ai',
          role: 'assistant',
          content: data.reply,
          source: data.source,
        },
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + '-err',
          role: 'assistant',
          content: "Sorry, I couldn't get a response. Please try again.",
          error: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const clearChat = useCallback(() => {
    setMessages([{
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm Wayfinder, your Waypoint travel assistant. Ask me about destinations, itinerary ideas, or how to use the trip planner.",
    }]);
  }, []);

  return { messages, isLoading, sendMessage, clearChat };
}
