import React, { useState } from 'react'
import './ChatInterface.css'

function ChatInterface({ group, community, onBack }) {
  const [message, setMessage] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (message.trim()) {
      setMessage('')
    }
  }

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <button className="back-btn" onClick={onBack}>&larr;</button>
        <div className="chat-header-info">
          <span className="chat-group-name"># {group.name}</span>
          <span className="chat-community-name">{community.name}</span>
        </div>
      </div>
      <div className="chat-messages">
        <div className="message-placeholder">
          <p>Messages will appear here</p>
        </div>
      </div>
      <form className="chat-input-form" onSubmit={handleSend}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button type="submit" className="send-btn">Send</button>
      </form>
    </div>
  )
}

export default ChatInterface
