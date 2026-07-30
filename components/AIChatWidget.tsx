'use client';

import { FormEvent, useMemo, useState } from 'react';

type Message = { author: 'Mossbark' | 'You'; text: string };

const starterMessages: Message[] = [
  {
    author: 'Mossbark',
    text: 'Hi — I can help compare products, explain ingredients, build an autoship plan, or direct urgent health concerns to a veterinarian.'
  }
];

function replyFor(input: string) {
  const value = input.toLowerCase();
  if (value.includes('symptom') || value.includes('vomit') || value.includes('emergency') || value.includes('pain')) {
    return 'I can share general safety information, but symptoms require a licensed veterinarian. If your pet has trouble breathing, collapse, severe pain, toxin exposure, bloat signs, urinary blockage, or repeated vomiting, seek emergency care now.';
  }
  if (value.includes('joint') || value.includes('senior')) {
    return 'For senior mobility, consider body condition, low-impact routines, traction, and a vet-reviewed joint supplement like Joint Thrive. I can also help build an autoship cadence.';
  }
  if (value.includes('cat') || value.includes('hydration')) {
    return 'For cats, hydration matters. Wet food, fountains, wide ceramic bowls, and urinary red-flag awareness are good starting points. Our Wild Salmon & Pumpkin recipe is moisture-rich.';
  }
  if (value.includes('return') || value.includes('shipping') || value.includes('order')) {
    return 'Orders over $49 ship free. Most unopened products are returnable within 30 days, and the care team can help with exchanges if your pet refuses a food.';
  }
  return 'A good Mossbark starting point is to choose by pet, life stage, and primary goal. For precise nutrition or medical needs, involve your veterinarian. Would you like dog, cat, supplement, or eco-friendly recommendations?';
}

export function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [input, setInput] = useState('');
  const unread = useMemo(() => (open ? 0 : 1), [open]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { author: 'You', text: trimmed }, { author: 'Mossbark', text: replyFor(trimmed) }]);
    setInput('');
  }

  return (
    <div className="chat-widget" aria-live="polite">
      {open ? (
        <section className="chat-panel" aria-label="Mossbark AI shopping concierge">
          <header>
            <div>
              <strong>Mossbark Concierge</strong>
              <small>Shopping help + safe education</small>
            </div>
            <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close concierge">×</button>
          </header>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={`${message.author}-${index}`} className={`chat-message ${message.author === 'You' ? 'from-user' : ''}`}>
                <strong>{message.author}</strong>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="chat-form">
            <label className="sr-only" htmlFor="chat-input">Ask Mossbark</label>
            <input id="chat-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about food, autoship, symptoms..." />
            <button type="submit" className="button button-primary button-small">Send</button>
          </form>
        </section>
      ) : null}
      <button className="chat-launcher" type="button" onClick={() => setOpen(true)} aria-label="Open AI shopping concierge">
        <span aria-hidden="true">✦</span>
        AI Concierge
        {unread ? <strong>{unread}</strong> : null}
      </button>
    </div>
  );
}
