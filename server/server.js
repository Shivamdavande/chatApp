const express = require('express');

const app = express();

const { createServer } = require('http');
const { Server } = require('socket.io');

const expServer = createServer(app);
const io = new Server(expServer, {
    cors: {
        origin: "*",
    }
});

io.on('connection', (socket) => {
    console.log("socket connected");

    socket.on('chat', (msg) => {
        console.log("messsage is :-",msg);
        io.emit('chat', msg);
    })

    socket.on('typing', () => {
        socket.broadcast.emit('typing');
    })

    socket.on("stop_typing", () => {
        socket.broadcast.emit("stop_typing");
    })
})

expServer.listen(3000, () => {
    console.log('Server is running on port 3000');
})