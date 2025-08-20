const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const PORT = 3000;
const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

io.on('connection', (socket) => {
  console.log(`Client đã kết nối: ${socket.id}`);

  // THAY ĐỔI 1: Lắng nghe sự kiện 'join_room'
  // Client sẽ gửi ID của Host mà nó muốn kết nối
  socket.on('join_room', (roomName) => {
    socket.join(roomName);
    console.log(`Client ${socket.id} đã tham gia phòng ${roomName}`);
    // Báo cho client kia biết có người mới vào
    socket.to(roomName).emit('user_joined', socket.id);
  });

  // THAY ĐỔI 2: Chuyển tiếp tin nhắn đến đúng phòng
  socket.on('offer', (data) => {
    console.log(`Nhận "offer" từ ${socket.id} trong phòng ${data.roomName}`);
    // Gửi offer chỉ đến người còn lại trong phòng
    socket.to(data.roomName).emit('offer', data.payload);
  });

  socket.on('answer', (data) => {
    console.log(`Nhận "answer" từ ${socket.id} trong phòng ${data.roomName}`);
    // Gửi answer chỉ đến người còn lại trong phòng
    socket.to(data.roomName).emit('answer', data.payload);
  });

  socket.on('ice_candidate', (data) => {
    // Không log ice_candidate nữa vì nó quá nhiều
    // Gửi ice_candidate chỉ đến người còn lại trong phòng
    socket.to(data.roomName).emit('ice_candidate', data.payload);
  });

  socket.on('disconnect', () => {
    console.log(`Client đã ngắt kết nối: ${socket.id}`);
  });
});

httpServer.listen(PORT, () => {
  console.log(`✅ Signaling server (với Rooms) đang chạy trên cổng ${PORT}`);
});
