// src/models/Message.model.ts
import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import User from "./User.model";
import { Subscription } from "@/models";

interface IMessage {
  id?: number;
  senderId: number;
  receiverId: number;
  subscriptionId: number;
  message: string;
  read?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "messages",
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ["subscription_id"],
    },
    {
      fields: ["sender_id"],
    },
    {
      fields: ["receiver_id"],
    },
    {
      fields: ["created_at"],
    },
  ],
})
export default class Message extends Model<
  IMessage,
  Optional<IMessage, "id" | "read">
> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "sender_id",
  })
  senderId!: number;

  @BelongsTo(() => User, "senderId")
  sender?: User;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "receiver_id",
  })
  receiverId!: number;

  @BelongsTo(() => User, "receiverId")
  receiver?: User;

  @ForeignKey(() => Subscription)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "subscription_id",
  })
  subscriptionId!: number;

  @BelongsTo(() => Subscription)
  subscription?: Subscription;

  @Column({ type: DataType.TEXT, allowNull: false })
  message!: string;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  read!: boolean;

  @CreatedAt
  @Column({ field: "created_at" })
  createdAt!: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  updatedAt!: Date;
}
