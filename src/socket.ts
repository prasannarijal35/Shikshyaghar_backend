import { Server } from "socket.io";
import { Subscription, TeacherSubject, Message, User } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

export const initSocket = (server: any) => {
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("joinRoom", async (subscriptionId: number) => {
      const subscription = await Subscription.findByPk(subscriptionId, {
        include: [{ model: TeacherSubject, as: "teacherSubject" }],
      });
      if (!subscription)
        return socket.emit("errorMessage", "Invalid subscription.");

      socket.join(`subscription_${subscriptionId}`);
    });

    socket.on("joinUser", (userId: number) => {
      socket.join(`user_${userId}`);
    });

    socket.on("sendMessage", async (data) => {
      const { senderId, subscriptionId, message } = data;
      const subscription = await Subscription.findByPk(subscriptionId, {
        include: [{ model: TeacherSubject, as: "teacherSubject" }],
      });
      if (!subscription || !subscription.teacherSubject)
        return socket.emit("errorMessage", "Invalid subscription.");

      const teacherId = subscription.teacherSubject.teacherId;
      const studentId = subscription.studentId;
      const now = new Date();

      if (
        subscription.status !== SubscriptionStatus.ACTIVE ||
        subscription.startDate > now ||
        subscription.endDate < now
      )
        return socket.emit("errorMessage", "Subscription not active.");

      if (![teacherId, studentId].includes(senderId))
        return socket.emit("errorMessage", "Unauthorized sender.");

      const receiverId = senderId === teacherId ? studentId : teacherId;

      const savedMessage = await Message.create({
        senderId,
        receiverId,
        subscriptionId,
        message,
      });

      const populatedMessage = await Message.findByPk(savedMessage.id, {
        include: [
          {
            model: User,
            as: "sender",
            attributes: ["id", "fullName", "profilePicture"],
          },
        ],
      });

      io.to(`subscription_${subscriptionId}`).emit(
        "receiveMessage",
        populatedMessage
      );
      io.to(`user_${receiverId}`).emit("newPrivateMessage", populatedMessage);
    });

    socket.on("markAsRead", async (messageId: number) => {
      const msg = await Message.findByPk(messageId);
      if (msg) {
        msg.read = true;
        await msg.save();
        io.to(`subscription_${msg.subscriptionId}`).emit(
          "messageRead",
          messageId
        );
      }
    });

    socket.on("disconnect", () =>
      console.log("Client disconnected:", socket.id)
    );
  });

  return io;
};
