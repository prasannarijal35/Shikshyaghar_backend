import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { Optional } from "sequelize";
// import { Grade } from './grade.model';
import Role from "@/enums/role";

export type UserRole = Role.STUDENT | Role.TEACHER;

interface IUser {
  id?: number;
  role: UserRole;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  gender: "male" | "female" | "other";
  birthYear: number;
  slug: string;

  currentlyStudying?: string;
  teachingExperience?: number;
  gradeId?: number;

  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  timestamps: true,
  underscored: true,
})
export class User extends Model<IUser, Optional<IUser, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @Column({
    type: DataType.ENUM("student", "teacher"),
    allowNull: false,
  })
  role!: UserRole;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  fullName!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  email!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  phone!: string;

  @Column({
    type: DataType.ENUM("male", "female", "other"),
    allowNull: false,
  })
  gender!: "male" | "female" | "other";

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  birthYear!: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  currentlyStudying?: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  teachingExperience?: number;

  //   @ForeignKey(() => Grade)
  //   @Column({
  //     type: DataType.INTEGER,
  //     allowNull: true,
  //   })
  //   gradeId?: number;

  //   @BelongsTo(() => Grade)
  //   grade?: Grade;
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  slug!: string;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default User;
