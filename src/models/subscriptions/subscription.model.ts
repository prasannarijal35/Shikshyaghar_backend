import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  BeforeCreate,
  BeforeUpdate,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import { User, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

interface ISubscription {
  id?: number;
  studentId: number;
  teacherSubjectId: number;
  startDate?: Date; // now optional
  endDate?: Date;
  duration: number; // Number of months
  status?: SubscriptionStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "subscriptions",
  timestamps: true,
  underscored: true,
})
class Subscription extends Model<
  ISubscription,
  Optional<ISubscription, "id" | "startDate" | "endDate" | "status">
> {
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

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  startDate!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  endDate!: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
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

  // Automatically set startDate and endDate
  @BeforeCreate
  @BeforeUpdate
  static setDates(instance: Subscription) {
    if (!instance.startDate) {
      instance.startDate = new Date();
    }

    if (instance.startDate && instance.duration) {
      const end = new Date(instance.startDate);
      end.setMonth(end.getMonth() + instance.duration);
      instance.endDate = end;
    }
  }
}

export default Subscription;
