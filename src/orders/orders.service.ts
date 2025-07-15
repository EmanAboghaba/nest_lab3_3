import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, PaymentMethod } from '../entities/order.entity';
import { Product } from '../entities/product.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: {
    amount: number;
    longitude: number;
    latitude: number;
    paymentMethod: PaymentMethod;
    clientId: number;
    productIds: number[];
  }): Promise<Order> {
    const client = await this.userRepository.findOne({ where: { id: data.clientId } });
    if (!client) {
      throw new Error('Client not found');
    }
    const products = await this.productRepository.find({ where: data.productIds.map(id => ({ id })) });
    const order = this.orderRepository.create({
      amount: data.amount,
      longitude: data.longitude,
      latitude: data.latitude,
      paymentMethod: data.paymentMethod,
      client,
      products,
    });
    return this.orderRepository.save(order);
  }

  async findOne(id: number): Promise<Order | null> {
    return this.orderRepository.findOne({
      where: { id },
      relations: ['client', 'products'],
    });
  }
}
