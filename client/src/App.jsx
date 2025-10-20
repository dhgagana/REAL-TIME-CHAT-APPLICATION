import { useEffect, useState } from "react";

function App() {
  const [ws, setWs] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => console.log("Connected to server");
    socket.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.type === "history") setMessages(msg.data);
      if (msg.type === "message") setMessages(prev => [...prev, msg.data]);
    };
    setWs(socket);
    return () => socket.close();
  }, []);

  const sendMessage = () => {
    if (ws && input.trim()) {
      ws.send(input);
      setInput("");
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className="bg-white shadow p-2 rounded">
            <p>{m.text}</p>
            <small className="text-gray-500">
              {new Date(m.timestamp).toLocaleTimeString()}
            </small>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white flex gap-2 border-t">
        <input
          type="text"
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
