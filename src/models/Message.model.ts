// src/models/Message.model.ts
import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import User from "./User.model";
import { Subscription } from "@/models";

@Table({ tableName: "messages" })
export default class Message extends Model {
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  senderId!: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER })
  receiverId!: number;

  @ForeignKey(() => Subscription)
  @Column({ type: DataType.INTEGER })
  subscriptionId!: number;

  @Column({ type: DataType.TEXT })
  message!: string;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  read!: boolean;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}
