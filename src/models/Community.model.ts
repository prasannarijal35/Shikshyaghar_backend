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
import { User, TeacherSubject } from "@/models";

interface ICommunity {
  id?: number;
  teacherSubjectId: number;
  senderId: number;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "communities",
  timestamps: true,
  underscored: true,
  indexes: [
    {
      fields: ["teacher_subject_id"],
    },
    {
      fields: ["sender_id"],
    },
    {
      fields: ["created_at"],
    },
  ],
})
class Community extends Model<ICommunity, Optional<ICommunity, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => TeacherSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    field: "teacher_subject_id",
  })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject?: TeacherSubject;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    field: "sender_id",
  })
  senderId!: number;

  @BelongsTo(() => User, "senderId")
  sender?: User;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  message!: string;

  @CreatedAt
  @Column({ field: "created_at" })
  createdAt!: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  updatedAt!: Date;
}

export default Community;
