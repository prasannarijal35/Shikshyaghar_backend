import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import Grade from "./Grade.model";
import User from "./User.model";

interface IStudent {
  id?: number;
  userId: number;
  educationLevel: string;
  bio?: string;
  gradeId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true })
export class Student extends Model<IStudent, Optional<IStudent, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    unique: true,
  })
  userId!: number;

  @BelongsTo(() => User)
  user!: User;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  educationLevel!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  bio?: string;

  @ForeignKey(() => Grade)
  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  gradeId?: number;

  @BelongsTo(() => Grade)
  grade?: Grade;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Student;
