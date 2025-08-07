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
  price?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "teacher_assignments",
  timestamps: true,
  underscored: true,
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
    type: DataType.DECIMAL(10, 2),
    allowNull: true,
  })
  price?: number;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default TeacherSubject;
