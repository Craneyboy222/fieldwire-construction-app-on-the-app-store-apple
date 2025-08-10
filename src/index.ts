import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app';

const port = process.env.PORT || 4000;
const httpServer = createServer(app);
const io = new Server(httpServer);

io.on('connection', (socket) => {
  console.log('a user connected');
  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

httpServer.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
