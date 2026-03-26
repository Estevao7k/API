import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { ItemStatus } from "./ItemStatus";
import { Category } from "./Category";

@Entity("items")
export class Item {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 255 })
    name!: string;

    @Column({ type: "int" })
    itemStatusId!: number;

    @Column({ type: "int" })
    categoryId!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @ManyToOne(() => ItemStatus, (itemStatus) => itemStatus.items)
    @JoinColumn({ name: "itemStatusId" })
    itemStatus!: ItemStatus;

    @ManyToOne(() => Category, (category) => category.items)
    @JoinColumn({ name: "categoryId" })
    category!: Category;
}
