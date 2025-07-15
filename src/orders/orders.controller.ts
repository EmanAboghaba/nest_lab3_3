import { Controller, Post, Body, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order, PaymentMethod } from '../entities/order.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

class CreateOrderDto {
  amount: number;
  longitude: number;
  latitude: number;
  paymentMethod: PaymentMethod;
  clientId: number;
  productIds: number[];
}

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() createOrderDto: CreateOrderDto, @CurrentUser() user: any): Promise<Order> {
    return this.ordersService.create(createOrderDto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any): Promise<Order | null> {
    return this.ordersService.findOne(id);
  }
}
