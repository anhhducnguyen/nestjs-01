import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { New } from 'src/new/entities/new.entity';
import { Like } from 'src/like/entities/like.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    User, 
    New,
    Like
  ])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
