import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import { User, Subscription, TeacherSubject } from "@/models";
import AttendanceStatus from "@/enums/attendanceStatus";

interface IAttendance {
  id?: number;
  subscriptionId: number;
  studentId: number;
  teacherSubjectId: number;
  attendanceDate: Date;
  status: AttendanceStatus;
  markedBy: number; // Teacher user ID
  remarks?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

@Table({
  tableName: "attendances",
  timestamps: true,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ["subscription_id", "attendance_date"],
      name: "unique_attendance_per_day",
    },
    {
      fields: ["student_id"],
    },
    {
      fields: ["teacher_subject_id"],
    },
    {
      fields: ["attendance_date"],
    },
    {
      fields: ["status"],
    },
  ],
})
class Attendance extends Model<IAttendance, Optional<IAttendance, "id">> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: number;

  @ForeignKey(() => Subscription)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "subscription_id",
  })
  subscriptionId!: number;

  @BelongsTo(() => Subscription)
  subscription?: Subscription;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "student_id",
  })
  studentId!: number;

  @BelongsTo(() => User, "studentId")
  student?: User;

  @ForeignKey(() => TeacherSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "teacher_subject_id",
  })
  teacherSubjectId!: number;

  @BelongsTo(() => TeacherSubject)
  teacherSubject?: TeacherSubject;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
    field: "attendance_date",
  })
  attendanceDate!: Date;

  @Column({
    type: DataType.ENUM(...Object.values(AttendanceStatus)),
    allowNull: false,
    defaultValue: AttendanceStatus.ABSENT,
  })
  status!: AttendanceStatus;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: "marked_by",
  })
  markedBy!: number;

  @BelongsTo(() => User, "markedBy")
  marker?: User;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  remarks?: string;

  @CreatedAt
  @Column({ field: "created_at" })
  createdAt!: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  updatedAt!: Date;
}

export default Attendance;
