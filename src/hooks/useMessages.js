import { useState } from 'react';

export const useMessages = () => {
  const [messages, setMessages] = useState([]);

  const sendMessage = (message) => {
    setMessages([...messages, { id: Date.now(), ...message }]);
  };

  return { messages, sendMessage };
};