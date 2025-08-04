import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  CreatedAt,
  UpdatedAt,
  HasOne,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import Role from "@/enums/role";
import Student from "./Student.model";
import Teacher from "./Teacher.model";

export type UserRole = Role.USER | Role.ADMIN | Role.STUDENT | Role.TEACHER;

interface IUser {
  id?: number;
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  address?: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true })
export class User extends Model<IUser, Optional<IUser, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  email!: string;

  @Column(DataType.STRING)
  password!: string;

  @Column(DataType.STRING)
  fullName!: string;

  @Column({
    type: DataType.ENUM(...Object.values(Role)),
    allowNull: false,
  })
  role!: UserRole;

  @Column(DataType.STRING)
  address?: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  slug!: string;

  @HasOne(() => Student)
  student?: Student;

  @HasOne(() => Teacher)
  teacher?: Teacher;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default User;
