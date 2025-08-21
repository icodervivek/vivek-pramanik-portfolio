"use client"

import { useState } from 'react';
import {DecryptingText}  from './DecryptingText';

function CyberpunkInterface() {
  const [currentMessage, setCurrentMessage] = useState("SYSTEM INITIALIZING...");

  const messages = [
    "SYSTEM INITIALIZING...",
    "ACCESSING MAINFRAME...",
    "DECRYPTING DATA...",
    "ACCESS GRANTED"
  ];

  return (
    <div className="bg-black p-8 font-mono">
      <DecryptingText
        targetText={currentMessage}
        speed={3}
      />
      <button
        onClick={() => {
          const nextIndex = (messages.indexOf(currentMessage) + 1) % messages.length;
          setCurrentMessage(messages[nextIndex]);
        }}
        className="mt-4 px-4 py-2 bg-green-500 text-black"
      >
        Next Message
      </button>
    </div>
  );
}