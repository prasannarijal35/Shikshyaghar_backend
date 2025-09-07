// src/models/TeacherSubject.model.ts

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
import Teacher from "./Teacher.model";
import GradeSubject from "./GradeSubject.model";

interface ITeacherSubject {
  id?: number;
  teacherId: number;
  gradeSubjectId: number;
  startTime: Date;
  duration: number;
  meetinglink: string;
  description?: string;
  price?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "teacher_subjects",
  timestamps: true,
  underscored: true, // converts camelCase to snake_case in DB
  indexes: [
    {
      unique: true,
      fields: ["teacher_id", "grade_subject_id"],
    },
  ],
})
class TeacherSubject extends Model<
  ITeacherSubject,
  Optional<ITeacherSubject, "id">
> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @ForeignKey(() => Teacher)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  teacherId!: number;

  @BelongsTo(() => Teacher)
  teacher!: Teacher;

  @ForeignKey(() => GradeSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  })
  gradeSubjectId!: number;

  @BelongsTo(() => GradeSubject)
  gradeSubject!: GradeSubject;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: "start_time", // maps startTime in model → start_time in DB
  })
  startTime!: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    comment: "Duration in minutes",
  })
  duration!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  meetinglink!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
    defaultValue: 0,
  })
  price?: number;

  @CreatedAt
  @Column({ field: "created_at" })
  createdAt!: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  updatedAt!: Date;
}

export default TeacherSubject;
