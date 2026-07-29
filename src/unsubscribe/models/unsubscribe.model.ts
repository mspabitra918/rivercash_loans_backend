import { Column, DataType, Model, Table } from 'sequelize-typescript';
interface UnsubscribeCreationAttrs {
  email: string;
  number: string;
  message: string;
}
@Table({
  tableName: 'unsubscribe',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Unsubscribe extends Model<Unsubscribe, UnsubscribeCreationAttrs> {
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare email: string;

  @Column({
    type: DataType.STRING(15),
    allowNull: false,
  })
  declare number: string;

  @Column({
    type: DataType.STRING(250),
    allowNull: false,
  })
  declare message: string;
}
