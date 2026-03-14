import { Injectable } from '@nestjs/common';
import { Orders } from './orders.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Orders)
        private ordersRepo: Repository<Orders>
    ) {}

    create(order: Partial<Orders>): Promise<Orders> {
        const newOrder = this.ordersRepo.create(order);
        return this.ordersRepo.save(newOrder);
    }
    
    findAll(): Promise<Orders[]> {
        return this.ordersRepo.find({
        relations: ['user'],
        });
    }

    
findById(id: number): Promise<Orders | null> {
  return this.ordersRepo.findOne({
    where: { id },
    relations: ['user'],
  });
}


async update(id: number, attrs: Partial<Orders>) {
  const order = await this.ordersRepo.findOneBy({ id });
  if (!order) {
    throw new Error('Order not found');
  }
  Object.assign(order, attrs);
  return this.ordersRepo.save(order);
}


async remove(id: number) {
  await this.ordersRepo.delete(id);
}


}
