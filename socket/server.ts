import { createServer } from "http";
import {Server} from "socket.io";

const httpServer = createServer();

const io = new Server(httpServer,{
  cors:{
    origin:"http://localhost:3000",
    methods:["GET","POST"],
  },
});

io.on("connection",(socket)=>{
  console.log("User Connected",socket.id);

  socket.on("send_message",(data)=>{
    console.log("Message Received", data);

    io.emit("receive_message", data);
  });

  socket.on("dissconnect",()=>{
    console.log("User disconnected",socket.id);
  });
});

const PORT = 3501;

httpServer.listen(PORT,()=>{
  console.log(`Socket Server Started on PORT: ${PORT}`)
})