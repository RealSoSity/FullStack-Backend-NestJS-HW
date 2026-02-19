import {
  BelongsTo,
  Column,
  ForeignKey,
  Table,
  Model,
  DataType,
} from 'sequelize-typescript';
import { Employee } from 'src/employee/entities/employee.entity';
import { Topic } from 'src/topic/entities/topic.entity';

@Table
export class Assessment extends Model {
  @ForeignKey(() => Employee)
  @Column
  declare employeeId: number;

  @ForeignKey(() => Topic)
  @Column
  declare topicId: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare date: Date;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  declare point: number;

  @BelongsTo(() => Employee)
  declare employee: Employee;

  @BelongsTo(() => Topic)
  declare topic: Topic;
}
