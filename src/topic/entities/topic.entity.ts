import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table
export class Topic extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare topicName: string;
}
