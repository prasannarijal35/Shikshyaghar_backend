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

// import { User, Teacher, Subject, SubscriptionPlan, Payment } from "@/models";
// import SubscriptionStatus from "@/enums/subscriptionStatus.enum";
// import PaymentStatus from "@/enums/paymentStatus.enum";

// interface ISubscription {
//   id?: number;
//   studentId: number;
//   teacherId: number;
//   subjectId: number;
//   subscriptionPlanId: number;
//   paymentId: number;
//   status: SubscriptionStatus;
//   paymentStatus: PaymentStatus;
//   startDate: Date;
//   endDate: Date;
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// @Table({
//   tableName: "subscriptions",
//   timestamps: true,
//   underscored: true,
// })
// class Subscription extends Model<ISubscription, Optional<ISubscription, "id">> {
//   @Column({
//     type: DataType.BIGINT,
//     autoIncrement: true,
//     primaryKey: true,
//   })
//   id!: number;

//   @Column({
//     type: DataType.ENUM,
//     values: Object.values(SubscriptionStatus),
//     defaultValue: SubscriptionStatus.PENDING,
//     allowNull: false,
//   })
//   status!: SubscriptionStatus;

//   @Column({
//     type: DataType.ENUM,
//     values: Object.values(PaymentStatus),
//     defaultValue: PaymentStatus.UNPAID,
//     allowNull: false,
//   })
//   paymentStatus!: PaymentStatus;

//   @Column({
//     type: DataType.DATE,
//     allowNull: false,
//   })
//   startDate!: Date;

//   @Column({
//     type: DataType.DATE,
//     allowNull: false,
//   })
//   endDate!: Date;

//   @CreatedAt
//   createdAt!: Date;

//   @UpdatedAt
//   updatedAt!: Date;

//   @ForeignKey(() => User)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//     onDelete: "CASCADE",
//     onUpdate: "CASCADE",
//   })
//   studentId!: number;

//   @BelongsTo(() => User)
//   student!: User;

//   @ForeignKey(() => Teacher)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//     onDelete: "CASCADE",
//     onUpdate: "CASCADE",
//   })
//   teacherId!: number;

//   @BelongsTo(() => Teacher)
//   teacher!: Teacher;

//   @ForeignKey(() => Subject)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//     onDelete: "CASCADE",
//     onUpdate: "CASCADE",
//   })
//   subjectId!: number;

//   @BelongsTo(() => Subject)
//   subject!: Subject;

//   @ForeignKey(() => SubscriptionPlan)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//     onDelete: "CASCADE",
//     onUpdate: "CASCADE",
//   })
//   subscriptionPlanId!: number;

//   @BelongsTo(() => SubscriptionPlan)
//   subscriptionPlan!: SubscriptionPlan;

//   @ForeignKey(() => Payment)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//     onDelete: "CASCADE",
//     onUpdate: "CASCADE",
//   })
//   paymentId!: number;

//   @BelongsTo(() => Payment)
//   payment!: Payment;
// }

// export default Subscription;
