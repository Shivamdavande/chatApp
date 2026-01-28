import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { nanoid } from 'nanoid'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

const socket = io("http://localhost:3000")
const id = nanoid(5)

const App = () => {

  const [message, setmessage] = useState("")
  const [chat, setchat] = useState([])
  const [typing, setTyping] = useState(false)

  const handlesubmit = (e) => {
    e.preventDefault()
    socket.emit('chat', { message })
    setmessage('')
  }

  function typeHandler() {
    socket.emit('typing')
    setTimeout(() => {
      socket.emit('stop_typing')
    }, 1000)
  }

  useEffect(() => {
    socket.on('chat', (payload) => {
      setchat((prev) => [...prev, payload])
    })

    socket.on('typing', () => {
      setTyping(true)
    })

    socket.on('stop_typing', () => {
      setTyping(false)
    })
  }, [])

  return (
    <div className="app">
      <div className="chat-glass">

        <header className="chat-header">
          <h1>Chat</h1>
          <span className="status">● Online</span>
        </header>

        {/* ================= CHAT BODY ================= */}
        <div className="chat-body">

          {/* Messages */}
          <AnimatePresence>
            {chat.map((item, index) => (
              <motion.div
                key={index}
                className="chat-bubble"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 120 }}
              >
                <p>{item.message}</p>
                <span className="id">id: {id}</span>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* 🔥 TYPING INDICATOR (YAHI PROPER PLACE HAI) */}
          <AnimatePresence>
            {typing && (
              <motion.div
                className="typing-indicator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="typing-bubble">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <span className="typing-text">AI is typing...</span>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* ================= INPUT ================= */}
        <form className="chat-input" onSubmit={handlesubmit}>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => {
              setmessage(e.target.value)
              typeHandler()
            }}
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            type="submit"
          >
            ➤
          </motion.button>
        </form>

      </div>
    </div>
  )
}

export default App
