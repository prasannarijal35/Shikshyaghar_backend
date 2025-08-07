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
import { PaymentMethod, PaymentStatus } from "@/enums";
import { User, Subscription } from "@/models";

interface IPayment {
  id?: number;
  subscriptionId: number;
  payerId: number;
  amount: number;
  paymentDate: Date;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  uid?: string;
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "payments",
  timestamps: true,
  underscored: true,
})
class Payment extends Model<IPayment, Optional<IPayment, "id">> {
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
  payerId!: number;

  @BelongsTo(() => User)
  payer!: User;

  @ForeignKey(() => Subscription)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  subscriptionId!: number;

  @BelongsTo(() => Subscription)
  subscription!: Subscription;

  @BelongsTo(() => Subscription)
  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  price!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  amount!: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
    unique: true,
  })
  uid?: string;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentMethod)),
    allowNull: false,
  })
  paymentMethod!: PaymentMethod;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
    defaultValue: PaymentStatus.PROCESSING,
  })
  status!: PaymentStatus;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  paymentDate!: Date;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Payment;
