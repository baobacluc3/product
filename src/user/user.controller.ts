import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';

@Controller('user')
export class UserController {
    constructor(private userService: UserService) {

    }

    findAll():Promise<User[]> {
        return this.userService.findAll();
    }

    @Get(':id')
  findOne(@Param('id') id: number): Promise<User | null> {
    return this.userService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.userService.remove(id);
  }

  
  @Post()
  create(@Body() user: Partial<User>): Promise<User> {
    return this.userService.create(user);
  }
}
