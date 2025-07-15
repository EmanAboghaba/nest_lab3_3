import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { User } from './user.entity';
import { Product } from './product.entity';

export enum PaymentMethod {
  CASH = 'Cash',
  VISA = 'Visa',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal')
  amount: number;

  @Column('decimal')
  longitude: number;

  @Column('decimal')
  latitude: number;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @ManyToOne(() => User, user => user.orders)
  client: User;

  @ManyToMany(() => Product, product => product.orders)
  @JoinTable()
  products: Product[];
} 