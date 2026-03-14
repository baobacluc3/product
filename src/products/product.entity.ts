//An Entity is just a blueprint that tells TypeORM what a Product looks like in the database. Entity = Database Table . An Entity represents a table in the database.
//Repository = Tool to access the table . A Repository is used to read/write data in the entity table.

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    name: string;
    
    @Column()
    description: string;

    @Column()
    price: number;
}



