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
import { User, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

interface ISubscription {
  id?: number;
  studentId: number;
  teacherSubjectId: number;
  startDate: Date;
  endDate: Date;
  duration: number;
  status: SubscriptionStatus;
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

  @Column(DataType.INTEGER)
  duration!: number;

  @Column({
    type: DataType.ENUM(...Object.values(SubscriptionStatus)),
    allowNull: false,
    defaultValue: SubscriptionStatus.ACTIVE,
  })
  status!: SubscriptionStatus;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Subscription;
