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
import GradeSubject from "./GradeSubject.model";

interface ISubject {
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
class Subject extends Model<ISubject, Optional<ISubject, "id">> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  slug!: string;

  @HasMany(() => GradeSubject, {
    onDelete: "CASCADE", // 🔹 cascade delete
    hooks: true, // 🔹 necessary for Sequelize to actually cascade
  })
  gradeSubjects!: GradeSubject[];

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Subject;
