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
import { User, Subscription } from "@/models";
import { PaymentMethod, PaymentStatus } from "@/enums";

interface IPayment {
  id?: number;
  amount: number;
  price: number;
  subscriptionId: number;
  payerId: number; // Student who made payment (same as subscription.studentId)
  paymentMethod: PaymentMethod; // KHALTI, ESEWA, etc.
  status: PaymentStatus; // PENDING, COMPLETED, FAILED
  uId: string; // Unique ID from payment gateway (e.g., Khalti pidx)
  transactionId: string | null; // Unique transaction ID for this payment
  paymentDate: Date; // When payment was initiated
  verifiedAt?: Date | null; // When payment was verified
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "payments",
  timestamps: true,
  underscored: true,
})
class Payment extends Model<IPayment> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
    comment: "Total amount paid (price × duration)",
  })
  amount!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
    comment: "Price per month from TeacherSubject",
  })
  price!: number;

  @ForeignKey(() => Subscription)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE", // 👈 Added this line
    onUpdate: "CASCADE", // 👈 Added this line
  })
  subscriptionId!: number;

  @BelongsTo(() => Subscription, {
    foreignKey: "subscriptionId",
    onDelete: "CASCADE", // 👈 Added this line
    onUpdate: "CASCADE", // 👈 Added this line
  })
  subscription!: Subscription;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    comment: "Always matches subscription.studentId",
  })
  payerId!: number;

  @BelongsTo(() => User, "payerId")
  payer!: User;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentMethod)),
    allowNull: false,
  })
  paymentMethod!: PaymentMethod;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
    defaultValue: PaymentStatus.PENDING,
  })
  status!: PaymentStatus;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
    comment: "Unique payment ID from payment gateway",
  })
  uId!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    unique: true,
    comment: "Transaction ID for this payment",
  })
  transactionId!: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: () => new Date(),
  })
  paymentDate!: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    comment: "When payment was verified by webhook",
  })
  verifiedAt!: Date | null;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Payment;
