import { Server } from "socket.io";
import { Subscription, TeacherSubject, Message } from "@/models";

export const initSocket = (server: any) => {
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Join subscription room
    socket.on("joinRoom", async (subscriptionId: number) => {
      const subscription = await Subscription.findByPk(subscriptionId, {
        include: [{ model: TeacherSubject, as: "teacherSubject" }],
      });
      if (!subscription) return;

      socket.join(`subscription_${subscriptionId}`);
    });

    // Send message
    socket.on("sendMessage", async (data) => {
      const { senderId, subscriptionId, message } = data;

      const subscription = await Subscription.findByPk(subscriptionId, {
        include: [{ model: TeacherSubject, as: "teacherSubject" }],
      });
      if (!subscription || !subscription.teacherSubject) return;

      const teacherId = subscription.teacherSubject.teacherId;
      const studentId = subscription.studentId;

      // Only allow teacher or student to send message
      if (![teacherId, studentId].includes(senderId)) return;

      // Determine receiver
      const receiverId = senderId === teacherId ? studentId : teacherId;

      // Save message
      const savedMessage = await Message.create({
        senderId,
        receiverId,
        subscriptionId,
        message,
      });

      // Broadcast message to the room
      io.to(`subscription_${subscriptionId}`).emit(
        "receiveMessage",
        savedMessage
      );
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
};
