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
} from "sequelize-typescript";
import { Optional } from "sequelize";
import { User, TeacherSubject } from "@/models";
import SubscriptionStatus from "@/enums/subscriptionStatus";

interface ISubscription {
  id?: number;
  studentId: number;
  teacherSubjectId: number;
  startDate?: Date;
  endDate?: Date;
  duration: number; // months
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
  student?: User; // optional for eager loading

  @ForeignKey(() => TeacherSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject?: TeacherSubject; // optional for eager loading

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
    validate: { isIn: [[1, 3, 6]] }, // only 1,3,6 months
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

  // Automatically set startDate and endDate on creation
  @BeforeCreate
  static setDates(instance: Subscription) {
    if (![1, 3, 6].includes(instance.duration)) {
      throw new Error("Invalid duration. Must be 1, 3, or 6 months.");
    }

    if (!instance.startDate) {
      instance.startDate = new Date();
    }

    const end = new Date(instance.startDate);
    end.setMonth(end.getMonth() + instance.duration);
    instance.endDate = end;

    if (instance.endDate <= instance.startDate) {
      throw new Error("endDate must be after startDate");
    }
  }
}

export default Subscription;
