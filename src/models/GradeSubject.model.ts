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
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "grade_subjects",
  timestamps: true,
  underscored: true,
})
class GradeSubject extends Model<IGradeSubject, Optional<IGradeSubject, "id">> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @ForeignKey(() => Grade)
  @Column({
    type: DataType.INTEGER, // ✅ changed from INTEGER to BIGINT
    allowNull: false,
  })
  gradeId!: number;

  @ForeignKey(() => Subject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  subjectId!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
    defaultValue: 0,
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

export default GradeSubject;
