import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import './App.css'

function App() {
  // Saves all messeges in an array, for now just in the frontend. Later we will send them to the backend and save them in a database.
  const [messages, setMessages] = useState<string[]>([]);

  const handleNewMessage = (text: string) => {
    // Add the new message to the list of messages. Later we will send it to the backend and get a response back from Kiro
    setMessages([...messages, text]);
    console.log("Meddelande att skicka till backend senare:", text);
  };

  return (
    <div className="app-div">
      <header>
        <h2>Kiro Chatbot</h2>
      </header>

      <main className="chat-area">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            {msg}
          </div>
        ))}
      </main>

      <ChatInput onSendMessage={handleNewMessage} />
    </div>
  )
}

export default App