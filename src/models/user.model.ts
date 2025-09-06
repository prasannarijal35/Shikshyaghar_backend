import bcrypt from "bcrypt";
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
  BeforeCreate,
  BeforeUpdate,
  BeforeValidate,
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
  phone?: number;
  gender?: string;
  birthYear?: number;
  address?: string;
  slug: string;
  profileCompleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true, tableName: "users" })
export class User extends Model<IUser, Optional<IUser, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  email!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  password!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  fullName!: string;

  @Column({
    type: DataType.ENUM(...Object.values(Role)),
    allowNull: false,
  })
  role!: UserRole;

  @Column(DataType.INTEGER)
  phone?: number;

  @Column(DataType.STRING)
  gender?: string;

  @Column(DataType.INTEGER)
  birthYear?: number;

  @Column(DataType.STRING)
  address?: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  slug!: string;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  profileCompleted!: boolean;

  @HasOne(() => Student)
  student?: Student;

  @HasOne(() => Teacher)
  teacher?: Teacher;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;

  @BeforeValidate
  static normalizeEmail(instance: User) {
    if (instance.email) instance.email = instance.email.trim().toLowerCase();
  }

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: User) {
    if (instance.changed("password")) {
      const plain = instance.password;
      const looksHashed = /^\$2[aby]\$/.test(plain);
      if (!looksHashed) {
        const saltRounds = Number(process.env.PASSWORD_SALT_ROUNDS || 10);
        instance.password = await bcrypt.hash(plain, saltRounds);
      }
    }
  }

  async comparePassword(candidate: string): Promise<boolean> {
    return bcrypt.compare(candidate, this.password);
  }

  toJSON() {
    const values = { ...this.get() } as Record<string, unknown>;
    delete values.password;
    return values;
  }
}

export default User;
