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

interface IGrade {
  id?: number;
  name: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const ALLOWED_GRADE_NAMES = ["8", "9", "10", "11", "12"];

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
    validate: {
      isIn: {
        args: [ALLOWED_GRADE_NAMES],
        msg: `Grade name must be one of ${ALLOWED_GRADE_NAMES.join(", ")}`,
      },
    },
  })
  name!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  slug!: string;

  @HasMany(() => Student)
  students?: Student[];

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Grade;
