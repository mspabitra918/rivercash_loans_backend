import { Column, DataType, Model, Table } from 'sequelize-typescript';
interface DoNotSellCreationAttrs {
  full_name: string;
  email: string;
  number: string;
  request_type: string;
}
@Table({
  tableName: 'do_not_sell',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class DoNotSell extends Model<DoNotSell, DoNotSellCreationAttrs> {
  @Column({
    type: DataType.STRING(120),
    allowNull: false,
  })
  declare full_name: string;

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
  declare request_type: string;
}
