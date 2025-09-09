import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import { Optional } from "sequelize";

interface IBlog {
  id?: number;
  image: string;
  category: string;
  title: string;
  description: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({ timestamps: true, underscored: true, tableName: "blogs" })
class Blog extends Model<IBlog, Optional<IBlog, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @Column({ type: DataType.STRING, allowNull: false })
  image!: string; // stores URL of the blog image

  @Column({ type: DataType.STRING, allowNull: false })
  category!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  title!: string;

  @Column({ type: DataType.TEXT, allowNull: false })
  description!: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  slug!: string;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}

export default Blog;
