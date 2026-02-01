import { socket } from "../socket";
import { useEffect, useState } from "react";

export default function Chat() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const chatId = "global";

  useEffect(() => {
    socket.emit("join", chatId);
    socket.on("receiveMessage", m => setMessages(p => [...p, m]));
  }, []);

  const send = () => {
    socket.emit("sendMessage", { chatId, content: msg });
    setMsg("");
  };

  return (
    <>
      {messages.map((m,i)=><p key={i}>{m.content}</p>)}
      <input value={msg} onChange={e=>setMsg(e.target.value)} />
      <button onClick={send}>Send</button>
    </>
  );
}

