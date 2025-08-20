// Import các thư viện cần thiết
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

// Cổng mà server sẽ lắng nghe
const PORT = 3000;

// Khởi tạo Express app và HTTP server
const app = express();
const httpServer = http.createServer(app);

// Khởi tạo Socket.IO server và gắn nó vào HTTP server
const io = new Server(httpServer, {
  // Cấu hình CORS để cho phép ứng dụng Android kết nối vào
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Lắng nghe sự kiện khi có một client (ứng dụng Android) kết nối tới
io.on('connection', (socket) => {
  console.log(`Một client đã kết nối: ${socket.id}`);

  // Lắng nghe tin nhắn "offer" từ một client
  socket.on('offer', (data) => {
    console.log(`Nhận được "offer" từ ${socket.id}`);
    socket.broadcast.emit('offer', data);
  });

  // Lắng nghe tin nhắn "answer" từ một client
  socket.on('answer', (data) => {
    console.log(`Nhận được "answer" từ ${socket.id}`);
    socket.broadcast.emit('answer', data);
  });

  // Lắng nghe tin nhắn "ice_candidate" từ một client
  socket.on('ice_candidate', (data) => {
    console.log(`Nhận được "ice_candidate" từ ${socket.id}`);
    socket.broadcast.emit('ice_candidate', data);
  });

  // Lắng nghe sự kiện khi một client ngắt kết nối
  socket.on('disconnect', () => {
    console.log(`Client đã ngắt kết nối: ${socket.id}`);
  });
});

// Cho server bắt đầu lắng nghe ở cổng đã định nghĩa
httpServer.listen(PORT, () => {
  console.log(`Signaling server đang chạy trên cổng ${PORT}`);
});