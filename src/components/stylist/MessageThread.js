import React from 'react';
import Card from '../common/Card';

const MessageThread = ({ messages }) => {
  return (
    <Card>
      <h3>Messages</h3>
      <div className="message-list">
        {messages.map(message => (
          <div key={message.id} className="message">
            <p>{message.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default MessageThread;