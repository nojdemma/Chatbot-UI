import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import './ChatInput.css';

// Define what the component needs "from the outside" (Props)
interface ChatInputProps {
  onSendMessage: (message: string) => void;
}

// Declares and export a constant called ChatInput
export const ChatInput = ({ onSendMessage }: ChatInputProps) => {
  // State to keep track of what the user is currently typing
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() !== '') {
      onSendMessage(text);
      setText(''); // clear the input field after sending the message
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