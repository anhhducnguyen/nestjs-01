import { Module } from '@nestjs/common';
import { NewService } from './new.service';
import { NewController } from './new.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { New } from './entities/new.entity';

@Module({
  imports: [TypeOrmModule.forFeature([New])],
  controllers: [NewController],
  providers: [NewService],
})
export class NewModule {}
