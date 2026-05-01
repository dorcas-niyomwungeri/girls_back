const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')

const app = express()
app.use(cors())

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*'
  }
})

let users = []

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('join', (username) => {
    if (users.length >= 4) {
      socket.emit('full')
      return
    }

    users.push({ id: socket.id, name: username })
    io.emit('users', users)
  })

  socket.on('message', (msg) => {
    io.emit('message', msg)
  })

  socket.on('disconnect', () => {
    users = users.filter(u => u.id !== socket.id)
    io.emit('users', users)
  })
})

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})
