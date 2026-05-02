import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import './ChatInput.css';

// Vi definierar vad komponenten behöver "utifrån" (Props)
interface ChatInputProps {
  onSendMessage: (message: string) => void;
}

export const ChatInput = ({ onSendMessage }: ChatInputProps) => {
  // State för att hålla koll på vad användaren skriver just nu
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() !== '') {
      onSendMessage(text);
      setText(''); // Rensa fältet efter att vi skickat
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Skriv till Kiro..."
        className="chat-input__field"
      />
      <button onClick={handleSend} className="chat-input__button">
        Skicka
      </button>
    </div>
  );
};