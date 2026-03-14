import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {
    
    constructor(
        @InjectRepository(User)
        private userRepo: Repository<User>){

    }

    findAll(): Promise<User[]> {
        return this.userRepo.find();
    }

    findOne(id: number): Promise<User | null>{
        return this.userRepo.findOneBy({id});
    }

    async remove(id : number): Promise<void> {
        await this.userRepo.delete(id);
    }

    create(user: Partial<User>): Promise<User> {
    const newUser = this.userRepo.create(user);
    return this.userRepo.save(newUser);
  }
}
