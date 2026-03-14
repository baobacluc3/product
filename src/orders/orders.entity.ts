import { User } from "src/user/user.entity";
import { Column, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


export class Orders {
    @PrimaryGeneratedColumn()
     id: number;

    @ManyToOne(() => User, (user) => user.orders)
    user: User;

    @Column()
    totalPrice: number;
    
}