import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";

interface ISubscription {
  id?: number;
  name: string;
  description?: string;
  durationInDays: number; // e.g., 30 for monthly, or custom number of days
  price: number;
  status: "active" | "inactive"; // optional
  createdAt?: Date;
  updatedAt?: Date;
  // gradesubject:string;
}

@Table({
  tableName: "subscriptions",
  timestamps: true,
  underscored: true,
})
class Subscription extends Model<ISubscription> {
  @Column({
    type: DataType.BIGINT,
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
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  durationInDays!: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  price!: number;

  @Column({
    type: DataType.ENUM("active", "inactive"),
    defaultValue: "active",
    allowNull: false,
  })
  status!: "active" | "inactive";

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Subscription;
