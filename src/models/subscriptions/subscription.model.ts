import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import { User, TeacherSubject } from "@/models"; // Make sure Student = User with student role

interface ISubscription {
  id?: number;
  studentId: number;
  teacherSubjectId: number;
  startDate: Date;
  endDate: Date;
  duration: number; // in days
  status: "active" | "expired";
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "subscriptions",
  timestamps: true,
  underscored: true,
})
class Subscription extends Model<ISubscription, Optional<ISubscription, "id">> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  studentId!: number;

  @BelongsTo(() => User)
  student!: User;

  @ForeignKey(() => TeacherSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject!: TeacherSubject;

  @Column(DataType.DATE)
  startDate!: Date;

  @Column(DataType.DATE)
  endDate!: Date;

  @Column(DataType.INTEGER) // in days
  duration!: number;

  @Column({
    type: DataType.ENUM("active", "expired"),
    defaultValue: "active",
  })
  status!: "active" | "expired";

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Subscription;
