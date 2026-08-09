import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AIChatDrawer({ isOpen, onClose }) {
  const { userProfile } = useAuth();
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: `Hello ${userProfile?.fullName || 'Athlete'}! I'm your advanced Pulse RAG AI Coach. I have synced your body telemetry, current split, and macro targets. What would you like to optimize today?` 
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setInputMessage('');
    setIsTyping(true);

    // Intelligent RAG Context Parsing Simulation
    setTimeout(() => {
      let aiReply = "Based on your current training parameters, maintaining progressive overload and hitting your hydration target of 3.5L daily will yield optimal growth.";
      
      const lower = userText.toLowerCase();
      if (lower.includes('diet') || lower.includes('meal') || lower.includes('protein') || lower.includes('food')) {
        aiReply = `Looking at your target profile, aim for roughly 1.8g to 2.2g of protein per kilogram of body weight. Distribute this across 4 clean meals to keep muscle protein synthesis elevated throughout the day.`;
      } else if (lower.includes('workout') || lower.includes('exercise') || lower.includes('gym') || lower.includes('routine')) {
        aiReply = `For your current split, make sure you take compound movements to 1-2 reps shy of failure (RPE 8-9). Prioritize a 3-second negative eccentric phase to maximize mechanical tension.`;
      } else if (lower.includes('sleep') || lower.includes('recovery') || lower.includes('fatigue')) {
        aiReply = `Recovery is where growth happens. Ensure you're getting 7.5 to 9 hours of quality REM sleep and taking 5g of creatine daily to support cellular energy replenishment.`;
      }

      setMessages(prev => [...prev, { role: 'assistant', content: aiReply }]);
      setIsTyping(false);
    }, 1400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md bg-[#121215] border border-white/10 rounded-3xl shadow-2xl flex flex-col h-[520px] overflow-hidden animate-fadeIn">
      
      {/* Chat Header */}
      <div className="bg-[#18181C] px-6 py-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-brand-neon/10 border border-brand-neon/30 flex items-center justify-center text-brand-neon">
            <Bot size={18} />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase text-white flex items-center gap-1.5">
              Pulse Intelligent RAG <Sparkles size={12} className="text-brand-neon" />
            </h3>
            <p className="text-[10px] text-emerald-400 font-bold">Neural Engine Synced</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="text-brand-muted hover:text-white transition cursor-pointer p-1"
        >
          <X size={18} />
        </button>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0A0A0C]/60">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-brand-neon text-black font-bold text-[10px]' : 'bg-[#18181C] text-brand-neon border border-white/10'}`}>
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div className={`max-w-[78%] p-3.5 rounded-2xl text-xs leading-relaxed ${msg.role === 'user' ? 'bg-brand-neon text-black font-medium rounded-tr-none' : 'bg-[#18181C] text-gray-200 border border-white/5 rounded-tl-none'}`}>
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-brand-muted text-[11px] italic pl-9">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-neon animate-pulse" />
            AI RAG engine is cross-referencing your biomechanics & macros...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Footer */}
      <form onSubmit={handleSendMessage} className="p-3 bg-[#121215] border-t border-white/10 flex items-center gap-2">
        <input 
          type="text"
          placeholder="Ask about your macros, training split, recovery..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className="flex-1 bg-[#18181C] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-neon"
        />
        <button 
          type="submit"
          className="p-3 bg-brand-neon text-black rounded-xl hover:opacity-90 transition cursor-pointer"
        >
          <Send size={16} />
        </button>
      </form>

    </div>
  );
}