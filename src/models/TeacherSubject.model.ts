// import {
//   Table,
//   Column,
//   Model,
//   DataType,
//   ForeignKey,
//   BelongsTo,
//   CreatedAt,
//   UpdatedAt,
// } from "sequelize-typescript";
// import { Optional } from "sequelize";
// import Subject from "./Subject.model";
// import Teacher from "./Teacher"; // Make sure this model exists

// interface ITeacherSubject {
//   id?: number;
//   teacherId: number;
//   subjectId: number;
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// @Table({
//   tableName: "teacher_subjects",
//   timestamps: true,
//   underscored: true,
// })
// class TeacherSubject extends Model<
//   ITeacherSubject,
//   Optional<ITeacherSubject, "id">
// > {
//   @Column({
//     type: DataType.BIGINT,
//     autoIncrement: true,
//     primaryKey: true,
//   })
//   id!: number;

//   @ForeignKey(() => Teacher)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//   })
//   teacherId!: number;

//   @ForeignKey(() => Subject)
//   @Column({
//     type: DataType.BIGINT,
//     allowNull: false,
//   })
//   subjectId!: number;

//   @BelongsTo(() => Teacher)
//   teacher!: Teacher;

//   @BelongsTo(() => Subject)
//   subject!: Subject;

//   @CreatedAt
//   createdAt!: Date;

//   @UpdatedAt
//   updatedAt!: Date;
// }

// export default TeacherSubject;
