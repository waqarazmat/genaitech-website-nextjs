'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hey — I'm the GenAITech agent. What are you trying to automate?" }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function sendChat() {
    const msg = input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: "Got it — I'll route this to Waqar. He usually replies in under 2 hours." }]);
    }, 900);
  }

  return (
    <>
      <button
        className={`gt-chat-launcher${open ? ' open' : ''}`}
        id="gt-chat-btn"
        title="Chat with us"
        onClick={() => setOpen(o => !o)}
      >
        {open ? '✕' : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>

      {open && (
        <div className="gt-chat-panel" id="gt-chat-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="gt-chat-header">
            <div className="gt-chat-header-avatar">
              <Image src="/assets/logo.svg" width={22} height={22} alt="GenAITech" style={{ filter: 'brightness(0) invert(1)', opacity: 0.85, display: 'block' }} />
            </div>
            <div className="gt-chat-header-info">
              <div className="gt-chat-header-name"><span className="gt-chat-status-dot"></span>GenAITech</div>
            </div>
          </div>
          <div className="gt-chat-messages" id="gt-chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`gt-chat-bubble gt-chat-bubble-${m.role}`}>{m.text}</div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="gt-chat-controls">
            <input
              className="gt-chat-input"
              type="text"
              placeholder="Ask anything…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') sendChat(); }}
            />
            <button className="gt-chat-send" onClick={sendChat}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
