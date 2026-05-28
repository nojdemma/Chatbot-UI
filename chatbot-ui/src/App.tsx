import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import './App.css'

function App() {

  // Similar to object in js
  type Message = {
    text: string;
    sender: "user" | "bot";
  }

  // Saves all input messages in an array, for now just in the frontend. Later it will be sent to the backend and saved in a database.
  const [messages, setMessages] = useState<Message[]>([]);

  const handleNewMessage = (text: string) => {
    // Add the new message to the list of input messages. Later it will be sent to the backend and get a response back from Kiro
    // ..messages is the current array of input messages, and this creates a new array with all the old messages plus the new one (text)
    setMessages([...messages, {text, sender: 'user'}]);
    console.log("Meddelande att skicka till backend senare:", text);
  };

  return (
    <div className="app-div">
      <header>
        <h2>Kiro Chatbot</h2>
      </header>

      <main className="chat-area">
        {/* Display all chat responses, TODO: Seperate input and bot answers */}
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={msg.sender === 'user' ? 'chat-message user-message' : 'chat-message bot-message'}
          >
            {msg.text}
          </div>
        ))}
      </main>

      <ChatInput onSendMessage={handleNewMessage} />
    </div>
  )
}

export default App