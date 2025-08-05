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
import Subject from "./Subject.model";
import Grade from "./Grade.model";

interface IGradeSubject {
  id?: number;
  gradeId: number;
  subjectId: number;
  price: number; // <-- Added this
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "grade_subjects",
  timestamps: true,
  underscored: true,
})
class SubjectGrade extends Model<IGradeSubject, Optional<IGradeSubject, "id">> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @ForeignKey(() => Grade)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
  })
  gradeId!: number;

  @ForeignKey(() => Subject)
  @Column({
    type: DataType.BIGINT,
    allowNull: false,
  })
  subjectId!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
    defaultValue: 0, // optional
  })
  price!: number;

  @BelongsTo(() => Grade)
  grade!: Grade;

  @BelongsTo(() => Subject)
  subject!: Subject;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default SubjectGrade;
