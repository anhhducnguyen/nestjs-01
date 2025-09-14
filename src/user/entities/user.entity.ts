import { Like } from 'src/like/entities/like.entity';
import { New } from 'src/new/entities/new.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => New, (news) => news.users)
  news: New[];

  @OneToMany(() => Like, (like) => like.user)
  likes: Like[];
}
