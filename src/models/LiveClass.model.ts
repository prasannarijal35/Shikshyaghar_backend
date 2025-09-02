// src/models/LiveClass.model.ts
import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import TeacherSubject from "./TeacherSubject.model";

@Table({ tableName: "live_classes" })
export default class LiveClass extends Model {
  @Column({ type: DataType.STRING, allowNull: false })
  title!: string; // e.g., "Math Live Class"

  @Column({ type: DataType.STRING, allowNull: false })
  zoomLink!: string; // Zoom meeting link

  @Column({ type: DataType.DATE, allowNull: false })
  startTime!: Date;

  @Column({ type: DataType.INTEGER, allowNull: false })
  duration!: number; // in minutes

  @ForeignKey(() => TeacherSubject)
  @Column({ type: DataType.INTEGER })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject!: TeacherSubject;

  @CreatedAt
  createdAt!: Date;

  @UpdatedAt
  updatedAt!: Date;
}
