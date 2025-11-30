import React from 'react';
import MessageThread from '../../components/stylist/MessageThread';

const Messages = () => {
  const messages = [];

  return (
    <div className="messages">
      <h1>Messages</h1>
      <MessageThread messages={messages} />
    </div>
  );
};

export default Messages;