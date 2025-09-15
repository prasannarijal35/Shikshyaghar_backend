import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";
import { Optional } from "sequelize";
import Teacher from "./Teacher.model";
import GradeSubject from "./GradeSubject.model";

interface TeacherSubjectAttributes {
  id?: number;
  teacherId: number;
  gradeSubjectId: number;
  startTime: string; // HH:mm:ss
  duration: number; // in minutes
  meetingLink: string;
  description?: string;
  price?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TeacherSubjectCreationAttributes
  extends Optional<TeacherSubjectAttributes, "id"> {}

@Table({
  tableName: "teacher_subjects",
  timestamps: true,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ["teacher_id", "grade_subject_id"],
    },
  ],
})
class TeacherSubject extends Model<
  TeacherSubjectAttributes,
  TeacherSubjectCreationAttributes
> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  id!: number;

  @ForeignKey(() => Teacher)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    field: "teacher_id",
  })
  teacherId!: number;

  @BelongsTo(() => Teacher)
  teacher!: Teacher;

  @ForeignKey(() => GradeSubject)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
    field: "grade_subject_id",
  })
  gradeSubjectId!: number;

  @BelongsTo(() => GradeSubject)
  gradeSubject!: GradeSubject;

  // TIME only (HH:mm:ss)
  @Column({
    type: DataType.TIME,
    allowNull: false,
    field: "start_time",
  })
  startTime!: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    comment: "Duration in minutes",
    validate: {
      min: 1,
      max: 1440,
    },
  })
  duration!: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    validate: {
      isUrl: true,
    },
    field: "meeting_link",
  })
  meetingLink!: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description?: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0,
    validate: {
      min: 0,
    },
  })
  price?: number;

  @CreatedAt
  @Column({ field: "created_at" })
  createdAt!: Date;

  @UpdatedAt
  @Column({ field: "updated_at" })
  updatedAt!: Date;

  @Column(DataType.VIRTUAL)
  get endTime(): string {
    const [hours, minutes, seconds] = this.startTime.split(":").map(Number);
    const startDate = new Date();
    startDate.setHours(hours, minutes + this.duration, seconds || 0);

    const hh = String(startDate.getHours()).padStart(2, "0");
    const mm = String(startDate.getMinutes()).padStart(2, "0");
    const ss = String(startDate.getSeconds()).padStart(2, "0");

    return `${hh}:${mm}:${ss}`;
  }

  // Helper method: formatted times
  getFormattedTimes(): { startTime: string; endTime: string } {
    return {
      startTime: this.startTime,
      endTime: this.endTime,
    };
  }

  // Check status (upcoming / ongoing / completed)
  getStatus(): "upcoming" | "ongoing" | "completed" {
    const now = new Date();

    const [startH, startM, startS] = this.startTime.split(":").map(Number);
    const startDate = new Date();
    startDate.setHours(startH, startM, startS || 0);

    const [endH, endM, endS] = this.endTime.split(":").map(Number);
    const endDate = new Date();
    endDate.setHours(endH, endM, endS || 0);

    if (now < startDate) return "upcoming";
    if (now >= startDate && now <= endDate) return "ongoing";
    return "completed";
  }
}

export default TeacherSubject;
