import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
  BelongsTo,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import User from "./User.model";
import { TeacherStatus } from "@/enums";
import TeacherSubject from "./TeacherSubject.model";
import Review from "./review.model";

interface ITeacher {
  id?: number;
  userId: number;
  bio?: string;
  experience?: number;
  availability?: string;
  qualification?: string;
  profilePicture?: string;
  documentUrl?: string;
  status?: TeacherStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true, tableName: "teachers" })
export class Teacher extends Model<ITeacher, Optional<ITeacher, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false, unique: true })
  userId!: number;

  @BelongsTo(() => User)
  user!: User;

  @Column({ type: DataType.TEXT, allowNull: true })
  bio?: string;

  @Column({ type: DataType.INTEGER, allowNull: true })
  experience?: number;

  @Column({ type: DataType.STRING, allowNull: true })
  availability?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  qualification?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  documentUrl?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  profilePicture?: string;

  @Column({
    type: DataType.ENUM(...Object.values(TeacherStatus)),
    defaultValue: TeacherStatus.PENDING,
  })
  status!: TeacherStatus;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;

  @HasMany(() => TeacherSubject, {
    onDelete: "CASCADE",
    hooks: true,
  })
  teacherSubjects!: TeacherSubject[];

  @HasMany(() => Review, {
    onDelete: "CASCADE",
    hooks: true,
  })
  reviews!: Review[];
}

export default Teacher;
