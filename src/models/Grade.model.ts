import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  HasMany,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import Student from "./Student.model";
import GradeSubject from "./GradeSubject.model";

interface IGrade {
  id?: number;
  name: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  timestamps: true,
  underscored: true,
})
class Grade extends Model<IGrade, Optional<IGrade, "id">> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    // Removed isIn validation to allow any grade name
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  slug!: string;

  @HasMany(() => Student, {
    onDelete: "CASCADE",
    hooks: true,
  })
  students?: Student[];

  @HasMany(() => GradeSubject, {
    onDelete: "CASCADE",
    hooks: true,
  })
  gradeSubjects?: GradeSubject[];

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Grade;
