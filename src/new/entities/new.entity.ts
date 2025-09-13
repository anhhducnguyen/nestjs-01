import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class New {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ nullable: true })
    content: string;

    @Column({ default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}
