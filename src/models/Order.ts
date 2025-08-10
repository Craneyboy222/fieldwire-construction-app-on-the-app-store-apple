import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    orderDate: Date;

    @ManyToOne(() => User, user => user.orders)
    user: User;

    @OneToMany(() => Product, product => product)
    products: Product[];

    @Column('decimal')
    totalAmount: number;
}
