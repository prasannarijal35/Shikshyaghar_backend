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
import User from "./User.model";

interface ITeacher {
  id?: number;
  userId: number;
  bio?: string;
  experience: number;
  availability: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true })
export class Teacher extends Model<ITeacher, Optional<ITeacher, "id">> {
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
    type: DataType.TEXT,
    allowNull: true,
  })
  bio?: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  experience!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  availability!: string;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Teacher;
