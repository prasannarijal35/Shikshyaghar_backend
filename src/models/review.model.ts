// models/Review.model.ts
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
import Teacher from "./Teacher.model";

interface IReview {
  id?: number;
  teacher?: Teacher;
  teacherId: number;
  description: string;  // testimonial text
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true, tableName: "reviews" })
export class Review extends Model<IReview, Optional<IReview, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => Teacher)
  @Column({ type: DataType.INTEGER, allowNull: false })
  teacherId!: number;

  @BelongsTo(() => Teacher)
  teacher!: Teacher;

  @Column({ type: DataType.TEXT, allowNull: false })
  description!: string;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Review;
