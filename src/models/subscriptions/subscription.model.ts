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
  duration: number;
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
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  studentId!: number;

  @BelongsTo(() => User)
  student?: User;

  @ForeignKey(() => TeacherSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject?: TeacherSubject;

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
    validate: { isIn: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]] },
  })
  duration!: number;

  @Column({
    type: DataType.ENUM(...Object.values(SubscriptionStatus)),
    allowNull: false,
    defaultValue: SubscriptionStatus.PENDING,
  })
  status!: SubscriptionStatus;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;

  @BeforeCreate
  static setDates(instance: Subscription) {
    if (![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].includes(instance.duration)) {
      throw new Error("Invalid duration. Must be between 1 and 11 months.");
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
