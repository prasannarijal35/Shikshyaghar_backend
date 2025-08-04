// import {
//   Table,
//   Column,
//   Model,
//   DataType,
//   CreatedAt,
//   UpdatedAt,
//   ForeignKey,
//   BelongsTo,
// } from "sequelize-typescript";
// import { Optional } from "sequelize";
// import User from "@/models/user.model";          // Student/User model
// import Teacher from "@/models/teacher.model";    // Teacher model
// import Subscription from "./subscriptionPlan.model"; // Subscription model
// import PaymentStatus from "@/enums/PaymentStatus";
// import PaymentMethod from "@/enums/PaymentMethod";

// interface IPayment {
//   id?: number;
//   subscriptionId: number;     // Link payment to subscription
//   studentId: number;          // Who paid
//   teacherId: number;          // Who gets paid after commission
//   totalAmount: number;        // Total paid by student
//   commissionAmount: number;   // Platform commission
//   teacherAmount: number;      // Amount paid to teacher
//   paymentMethod: PaymentMethod;
//   paymentStatus: PaymentStatus;
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// @Table({
//   tableName: "payments",
//   timestamps: true,
//   underscored: true,
// })
// class Payment extends Model<IPayment, Optional<IPayment, "id">> {
//   @Column({
//     type: DataType.BIGINT,
//     autoIncrement: true,
//     primaryKey: true,
//   })
//   id!: number;

//   @ForeignKey(() => Subscription)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//   })
//   subscriptionId!: number;

//   @BelongsTo(() => Subscription)
//   subscription!: Subscription;

//   @ForeignKey(() => User)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//   })
//   studentId!: number;

//   @BelongsTo(() => User)
//   student!: User;

//   @ForeignKey(() => Teacher)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//   })
//   teacherId!: number;

//   @BelongsTo(() => Teacher)
//   teacher!: Teacher;

//   @Column({
//     type: DataType.DECIMAL(10, 2),
//     allowNull: false,
//   })
//   totalAmount!: number;

//   @Column({
//     type: DataType.DECIMAL(10, 2),
//     allowNull: false,
//   })
//   commissionAmount!: number;

//   @Column({
//     type: DataType.DECIMAL(10, 2),
//     allowNull: false,
//   })
//   teacherAmount!: number;

//   @Column({
//     type: DataType.ENUM(...Object.values(PaymentMethod)),
//     allowNull: false,
//   })
//   paymentMethod!: PaymentMethod;

//   @Column({
//     type: DataType.ENUM(...Object.values(PaymentStatus)),
//     allowNull: false,
//   })
//   paymentStatus!: PaymentStatus;

//   @CreatedAt
//   createdAt!: Date;

//   @UpdatedAt
//   updatedAt!: Date;
// }

// export default Payment;
